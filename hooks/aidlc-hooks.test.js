import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HOOK = path.join(__dirname, 'aidlc-hooks.js');

function runHook(cmd, payload) {
  const stdout = execFileSync(process.execPath, [HOOK, cmd], {
    input: JSON.stringify(payload),
    encoding: 'utf8',
  });
  return stdout.trim() ? JSON.parse(stdout) : {};
}

function makeTempRepo(withSteering = true) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aidlc-lite-test-'));
  if (withSteering) {
    fs.mkdirSync(path.join(dir, 'docs', 'steering', 'details'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'docs', 'steering', 'product.md'), '# Product');
    fs.writeFileSync(path.join(dir, 'docs', 'steering', 'details', 'entity-map.md'), '# Entities');
  }
  return dir;
}

test('session-start injects steering when present and returns {} otherwise', () => {
  const withSteering = makeTempRepo(true);
  const res1 = runHook('session-start', { cwd: withSteering });
  assert.equal(res1.injectSteps.length, 1);
  assert.match(res1.injectSteps[0].systemMessage.systemMessage, /docs\/steering\/product\.md/);
  assert.match(res1.injectSteps[0].systemMessage.systemMessage, /details\/entity-map\.md/);

  const noSteering = makeTempRepo(false);
  const res2 = runHook('session-start', { cwd: noSteering });
  assert.deepEqual(res2, {});
});

test('pre-tool-use denies code edit once when steering unread, then allows', () => {
  const repo = makeTempRepo(true);
  const transcript = path.join(repo, 'transcript.jsonl');
  fs.writeFileSync(transcript, '');
  const cid = `test-cid-${Date.now()}`;
  const payload = {
    conversationId: cid,
    cwd: repo,
    transcriptPath: transcript,
    toolCall: { name: 'edit_file', args: { Path: path.join(repo, 'src', 'main.go') } },
  };
  const first = runHook('pre-tool-use', payload);
  assert.equal(first.decision, 'deny');
  assert.match(first.reason, /steering has not been read/i);
  assert.match(first.reason, /product\.md/);

  const second = runHook('pre-tool-use', payload);
  assert.deepEqual(second, {});
});

test('pre-tool-use passes through when steering was read in transcript', () => {
  const repo = makeTempRepo(true);
  const transcript = path.join(repo, 'transcript.jsonl');
  const productPath = path.join(repo, 'docs', 'steering', 'product.md');
  fs.writeFileSync(
    transcript,
    JSON.stringify({
      type: 'PLANNER_RESPONSE',
      tool_calls: [{ name: 'read_file', args: { Path: JSON.stringify(productPath) } }],
    }) + '\n',
  );
  const res = runHook('pre-tool-use', {
    conversationId: `test-read-${Date.now()}`,
    cwd: repo,
    transcriptPath: transcript,
    toolCall: { name: 'write_file', args: { Path: path.join(repo, 'src', 'main.go') } },
  });
  assert.deepEqual(res, {});
});

test('stop suggests review and steering check on code edit, respects continuationActive', () => {
  const repo = makeTempRepo(true);
  const transcript = path.join(repo, 'transcript.jsonl');
  const codeFile = path.join(repo, 'src', 'app.go');
  const lines = [
    { type: 'USER_INPUT', source: 'USER_EXPLICIT', content: 'edit app.go' },
    { type: 'PLANNER_RESPONSE', tool_calls: [{ name: 'edit_file', args: { Path: JSON.stringify(codeFile) } }] },
  ];
  fs.writeFileSync(transcript, lines.map((l) => JSON.stringify(l)).join('\n') + '\n');

  const cid = `test-stop-${Date.now()}`;
  const res = runHook('stop', {
    conversationId: cid,
    cwd: repo,
    transcriptPath: transcript,
    continuationActive: false,
    terminationReason: 'NO_TOOL_CALL',
  });
  assert.equal(res.decision, 'continue');
  assert.match(res.reason, /Review:/);
  assert.match(res.reason, /aidlc-lite review/);
  assert.match(res.reason, /Steering:/);

  const res2 = runHook('stop', {
    conversationId: cid,
    cwd: repo,
    transcriptPath: transcript,
    continuationActive: true,
    terminationReason: 'NO_TOOL_CALL',
  });
  assert.deepEqual(res2, {});
});

test('stop triggers retro when re-editing a file in an aidlc-lite skill session', () => {
  const repo = makeTempRepo(false);
  const transcript = path.join(repo, 'transcript.jsonl');
  const docFile = path.join(repo, 'docs', 'specs', 'auth', 'fixbug_login.md');
  const skillPath = '/home/user/.gemini/config/plugins/aidlc-lite/skills/spec-dev/SKILL.md';
  const lines = [
    { type: 'USER_INPUT', source: 'USER_EXPLICIT', content: 'write fixbug' },
    { type: 'PLANNER_RESPONSE', tool_calls: [{ name: 'read_file', args: { Path: JSON.stringify(skillPath) } }, { name: 'write_file', args: { Path: JSON.stringify(docFile) } }] },
    { type: 'USER_INPUT', source: 'USER_EXPLICIT', content: 'missing null check, fix it' },
    { type: 'PLANNER_RESPONSE', tool_calls: [{ name: 'edit_file', args: { Path: JSON.stringify(docFile) } }] },
  ];
  fs.writeFileSync(transcript, lines.map((l) => JSON.stringify(l)).join('\n') + '\n');

  const res = runHook('stop', {
    conversationId: `test-retro-skill-${Date.now()}`,
    cwd: repo,
    transcriptPath: transcript,
    continuationActive: false,
    terminationReason: 'NO_TOOL_CALL',
  });
  assert.equal(res.decision, 'continue');
  assert.match(res.reason, /Retro:/);
  assert.doesNotMatch(res.reason, /Review:/);
});

test('retro log .yml inside retro_dir is not treated as code', () => {
  const repo = makeTempRepo(true);
  const transcript = path.join(repo, 'transcript.jsonl');
  fs.writeFileSync(transcript, '');
  const pre = runHook('pre-tool-use', {
    conversationId: `test-retro-pre-${Date.now()}`,
    cwd: repo,
    transcriptPath: transcript,
    toolCall: { name: 'write_file', args: { Path: path.join(repo, 'docs', 'retro', '2026-12-16-abc.yml') } },
  });
  assert.deepEqual(pre, {});

  const stopFor = (file, suffix) => {
    const lines = [
      { type: 'USER_INPUT', source: 'USER_EXPLICIT', content: 'write file' },
      { type: 'PLANNER_RESPONSE', tool_calls: [{ name: 'write_file', args: { Path: JSON.stringify(file) } }] },
    ];
    fs.writeFileSync(transcript, lines.map((l) => JSON.stringify(l)).join('\n') + '\n');
    return runHook('stop', {
      conversationId: `test-retro-stop-${suffix}-${Date.now()}`,
      cwd: repo,
      transcriptPath: transcript,
      continuationActive: false,
      terminationReason: 'NO_TOOL_CALL',
    });
  };
  assert.deepEqual(stopFor(path.join(repo, 'docs', 'retro', 'x.yml'), 'retro'), {});
  assert.match(stopFor(path.join(repo, 'ci.yml'), 'ci').reason, /Review:/);
});
