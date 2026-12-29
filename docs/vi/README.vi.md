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

Quy trình AI-DLC có hai plugin, dùng cho hai cỡ dự án khác nhau. Cả hai đều soạn tài liệu, chờ bạn duyệt, rồi mới code.

- **`aidlc`** là bản đầy đủ, cho hệ thống có nhiều service, nhiều team. Mỗi tính năng đi từ đặc tả cho khách hàng (SRS), thiết kế tổng quan (BD), thiết kế chi tiết từng service, tới code, test case và review. Plugin còn quản lý tài liệu chung của hệ thống như kiến trúc, quy ước code, quyết định kỹ thuật.
- **`aidlc-lite` (plugin này)** là bản gọn, cho một dự án đơn. Bạn mô tả dự án một lần trong vài file gọi là steering (nghiệp vụ, stack, cấu trúc code). Sau đó mỗi tính năng chỉ cần ba file: `requirements.md` (làm gì), `design.md` (làm thế nào), `tasks.md` (các bước), rồi code, test case và review. Bug hoặc thay đổi nhỏ chỉ cần một file.

So sánh chi tiết:

| | `aidlc` | `aidlc-lite` |
| --- | --- | --- |
| Phù hợp với | Hệ thống nhiều service, nhiều team; dự án phải bàn giao tài liệu cho khách hàng | Một dự án đơn, team nhỏ hoặc một người |
| Tài liệu nền | SRD, SAD; TDD và playbook cho từng service | Steering: `product.md`, `tech.md`, `structure.md` |
| Tài liệu tính năng | SRS, BD, API contract, DB design, Detail Design theo service | `requirements.md`, `design.md`, `tasks.md` |
| Đổi yêu cầu, sửa bug | Hồ sơ change riêng; đóng change thì cập nhật lại SRS, API, DB | Một file `cr_*.md` hoặc `fixbug_*.md` trong thư mục tính năng |
| Kiểm thử | Test case, test suite xuyên tính năng, test plan | Test case |
| Quyết định kỹ thuật | SDD, RFC, ADR | Không có |
| Xuất file | Word (SRS, BD), Excel (test case) | Excel (test case) |
| Số skill | 7 | 4 |
| Đánh đổi | Nhiều tài liệu và nhiều lần duyệt hơn | Không có SRS / BD, không quản lý tài liệu theo từng service |

- Khách hàng cần SRS / BD, hoặc một tính năng thường chạm từ hai service: chọn `aidlc`.
- Còn lại, hoặc đang phân vân: bắt đầu với `aidlc-lite`.

Mỗi dự án chỉ bật **một** trong hai plugin: bật cả hai thì hook chạy hai lần và skill trùng chức năng. Hai plugin dùng cấu trúc `docs/` khác nhau và không tự chuyển đổi, nên hãy chọn từ đầu dự án. `aidlc` nằm ở repo riêng: [aidlc-gemini](https://github.com/bianitech/aidlc-gemini).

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
