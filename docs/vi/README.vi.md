# aidlc-lite — AI Development Lifecycle bản gọn cho Gemini (Antigravity)

[English](../../README.md) | Tiếng Việt

Plugin bản gọn giúp Gemini (Antigravity) làm việc theo quy trình có tài liệu cho **một dự án đơn** (không phải monorepo hay hệ thống nhiều project): steering → requirements → design → tasks → code → test case → review. Mọi tài liệu của một tính năng nằm chung một thư mục phẳng.

Plugin không tạo SRS/BD. Dự án có sẵn SRS, BD hoặc tài liệu khác vẫn dùng chúng làm input được.

| Skill | Dùng khi |
| --- | --- |
| `spec-dev` | Tạo steering; viết requirements → design → tasks rồi code; fix bug, change request, tính năng nhỏ |
| `testcase` | Sinh test case từ bất kỳ nguồn requirement nào; xuất Excel |
| `review` | Review code, sinh report 3 phần (Code Review, Domain Review, Architecture Review) |
| `retro` | Cập nhật perspective từ retro log; ghi feedback cho plugin owner |

Chi tiết: [Các loại tài liệu](documents.md) và [Hướng dẫn sử dụng skill](usage.md).

### Chọn `aidlc` hay `aidlc-lite`

Cả `aidlc` và `aidlc-lite` đều là quy trình triển khai cụ thể của **agentic coding**, cùng theo nguyên tắc: Gemini soạn tài liệu, dừng chờ bạn duyệt, rồi mới viết code.

- **[`aidlc`](https://github.com/bianitech/aidlc-gemini)** là phiên bản hiện tại, dùng được cho cả hệ thống nhiều service/nhiều team lẫn dự án đơn. Với dự án lớn hoặc cần bàn giao tài liệu cho khách hàng, bạn dùng đủ quy trình (SRS, BD, DD theo service, kiến trúc, quyết định kỹ thuật). Với dự án đơn, team nhỏ hoặc làm một mình, chỉ cần không tạo các tài liệu tùy chọn là vẫn gọn nhẹ — mà sau này dự án phình to vẫn mở rộng tiếp được trên cùng cấu trúc.
- **`aidlc-lite` (plugin này)** là phiên bản cũ (**legacy**) của `aidlc`, hướng tới dự án đơn, team nhỏ hoặc làm một mình, với ưu điểm là **triển khai và sử dụng đơn giản hơn `aidlc`**. Bạn chỉ cần mô tả dự án trong vài file steering (nghiệp vụ, công nghệ, cấu trúc code), mỗi tính năng gồm 3 file (`requirements.md`, `design.md`, `tasks.md`), bug hoặc thay đổi nhỏ dùng một file riêng.

| Tiêu chí | `aidlc` (hiện tại) | `aidlc-lite` (legacy) |
| --- | --- | --- |
| Phù hợp với | Mọi cỡ dự án: đầy đủ cho hệ thống nhiều service/team, hoặc bỏ qua tài liệu tùy chọn cho dự án đơn, team nhỏ, làm một mình | Dự án đơn, team nhỏ hoặc làm một mình muốn cách triển khai và sử dụng đơn giản nhất |
| Tài liệu nền | SRD, TDD cho từng service (SAD, playbook tùy chọn) | Steering: `product.md`, `tech.md`, `structure.md` |
| Tài liệu tính năng | SRS bắt buộc; BD, API contract, DB design, Detail Design theo service tùy chọn | `requirements.md`, `design.md`, `tasks.md` |
| Đổi yêu cầu, sửa bug | Mở hồ sơ change riêng; khi đóng change mới cập nhật lại SRS, API, DB | Một file `cr_*.md` hoặc `fixbug_*.md` trong thư mục tính năng |
| Kiểm thử | Test case (bắt buộc); test suite liên tính năng, test plan (tùy chọn) | Test case |
| Quyết định kỹ thuật | SDD, RFC, ADR (tùy chọn) | Không có |
| Xuất file | Word (SRS, BD), Excel (test case) | Excel (test case) |
| Số skill | 7 | 4 |
| Đánh đổi | Cấu trúc nhiều mục hơn, cần hiểu quy trình change và trạng thái tài liệu | Là bản legacy; triển khai và sử dụng đơn giản hơn nhưng không có SRS / BD, không tách tài liệu theo từng service |

- **Bắt đầu dự án mới:** chọn [`aidlc`](https://github.com/bianitech/aidlc-gemini). Nếu là dự án đơn, team nhỏ hoặc làm một mình, chỉ cần bỏ qua các tài liệu tùy chọn.
- **Dự án đơn muốn triển khai và sử dụng thật đơn giản, hoặc đã quen cấu trúc cũ:** có thể chọn `aidlc-lite`.

Mỗi dự án chỉ nên bật **một** trong hai plugin: bật cả hai thì hook chạy hai lần và skill trùng chức năng. Hai plugin dùng cấu trúc `docs/` khác nhau và không tự chuyển đổi. `aidlc` nằm ở repo riêng: [aidlc-gemini](https://github.com/bianitech/aidlc-gemini).

---

## 1. Cài đặt

### Yêu cầu

- Google Antigravity (Gemini)
- Node.js (chạy hook của plugin trong `hooks/aidlc-hooks.js`)
- Python 3 — chạy script kiểm tài liệu; xuất Excel test case cần thêm `pip install openpyxl`

### Cài plugin

Repo này là thư mục gốc của một Antigravity plugin (`plugin.json`, `hooks.json`, `rules/`, `skills/`, `hooks/`, `shared/`). Chọn **một** scope:

**Cách 1: Scope user (khuyến nghị — dùng cho mọi dự án trên máy)**

macOS / Linux:

```bash
git clone https://github.com/bianitech/aidlc-lite-gemini.git ~/.gemini/config/plugins/aidlc-lite
```

Windows (PowerShell):

```powershell
git clone https://github.com/bianitech/aidlc-lite-gemini.git "$env:USERPROFILE\.gemini\config\plugins\aidlc-lite"
```

**Cách 2: Scope workspace (dùng chung cho cả team trong một repo)**

```bash
git clone https://github.com/bianitech/aidlc-lite-gemini.git .agents/plugins/aidlc-lite
```

> Chỉ bật một trong hai plugin `aidlc`, `aidlc-lite` cho mỗi dự án: bật cả hai thì hook chạy hai lần và skill trùng chức năng.

### Kiểm tra và cập nhật

- Xác nhận **AI-DLC Lite** (`aidlc-lite`) đang bật trên trang **Customizations / Plugins** với đủ 4 skill (`spec-dev`, `testcase`, `review`, `retro`), rules và hooks.
- Có thể chạy thử unit test của hook:

```bash
node --test ~/.gemini/config/plugins/aidlc-lite/hooks/aidlc-hooks.test.js
```

- Cập nhật: `git -C ~/.gemini/config/plugins/aidlc-lite pull` (hoặc `.agents/plugins/aidlc-lite`).

---

## 2. Cấu hình — `aidlc.config.yml`

File tùy chọn ở thư mục gốc dự án. Copy [shared/aidlc.config.yml](../../shared/aidlc.config.yml) và chỉ giữ các key cần đổi:

| Key | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `specs_dir` | `docs/specs` | Gốc chứa toàn bộ spec |
| `steering_dir` | `docs/steering` | Steering của dự án: `product.md`, `tech.md`, `structure.md`, tùy chọn `details/` |
| `template_dir` | `docs/templates` | Template của dự án: `testcase.xlsx`, `testcase.md` |
| `perspective_dir` | `docs/perspectives` | File quan điểm của dự án |
| `retro_dir` | `docs/retro` | Retro log và `feedback.md` cho plugin owner |
| `review_impact_analysis` | `false` | `true`: thêm bảng "Phạm vi ảnh hưởng" vào report review |

---

## 3. Cấu trúc thư mục

```text
project-root/
├── aidlc.config.yml                   # (tùy chọn)
└── docs/
    ├── steering/                      # steering_dir (spec-dev — steering flow)
    │   ├── product.md                 # điểm vào: domain + Bản đồ steering (Section 0)
    │   ├── tech.md                    # tech stack & coding standards
    │   ├── structure.md               # kiến trúc & cấu trúc thư mục
    │   └── details/                   # (tùy chọn) case cụ thể, mỗi file một chủ đề
    ├── specs/                         # specs_dir
    │   └── {spec}/                    # một thư mục phẳng cho mỗi tính năng
    │       ├── requirements.md        # spec-dev (spec flow)
    │       ├── design.md
    │       ├── tasks.md
    │       ├── plan_{plan}.md         # spec-dev (quick flow)
    │       ├── fixbug_{bug}.md
    │       ├── cr_{cr}.md
    │       ├── testcases/             # testcase ({name}.md, {name}-{version}.xlsx)
    │       └── reviews/               # review ({task}-YYMMDD-HHmm.md)
    ├── perspectives/                  # perspective_dir (tùy chọn)
    ├── templates/                     # template_dir (tùy chọn)
    └── retro/                         # retro_dir
```

---

## 4. Rule và hook đi kèm

- **Rules (`rules/`):** `AGENTS.md` (ưu tiên quy trình + steering là rule dự án) cùng `communication.md`, `coding-principles.md`, `context-optimization.md`, `git-safety.md`, `karpathy-coding-guideline.md`. Có thể xóa rule tùy chọn không dùng (giữ lại `AGENTS.md`).
- **Hooks (`hooks.json`):** `SessionStart` nạp danh sách file steering; `PreToolUse` (`write_file|edit_file`) chặn sửa code một lần mỗi session nếu chưa đọc steering; `Stop` đề xuất review/test case với thay đổi code đáng kể và ghi retro log khi vi phạm steering hoặc sửa lại output của skill.
