# aidlc-lite — Quy trình phát triển phần mềm cùng AI bản gọn (legacy) cho Gemini (Antigravity)

[English](../../README.md) | Tiếng Việt

## Mục lục

- [Giới thiệu](#giới-thiệu)
  - [Chọn aidlc hay aidlc-lite](#chọn-aidlc-hay-aidlc-lite)
  - [Các skill](#các-skill)
  - [Đọc thêm tài liệu nào](#đọc-thêm-tài-liệu-nào)
- [1. Cài đặt](#1-cài-đặt)
  - [1.1. Yêu cầu](#11-yêu-cầu)
  - [1.2. Cài plugin](#12-cài-plugin)
  - [1.3. Kiểm tra và cập nhật](#13-kiểm-tra-và-cập-nhật)
  - [1.4. Rule đi kèm plugin](#14-rule-đi-kèm-plugin)
- [2. Bắt đầu nhanh](#2-bắt-đầu-nhanh)
- [3. Cấu hình cho dự án](#3-cấu-hình-cho-dự-án)
- [4. Cấu trúc thư mục](#4-cấu-trúc-thư-mục)
- [5. Hành vi tự động (hook)](#5-hành-vi-tự-động-hook)
- [6. FAQ](#6-faq)

## Giới thiệu

`aidlc-lite` là một quy trình triển khai cụ thể của **agentic coding** cho Gemini (Antigravity) — hiện là phiên bản cũ (**legacy**) của `aidlc`, hướng tới **một dự án đơn**, team nhỏ hoặc làm một mình (không dành cho monorepo hay hệ thống nhiều service). Thay vì để AI tự code theo prompt rời rạc, quy trình đi theo trình tự có tài liệu: tạo steering cho dự án → `requirements.md` → `design.md` → `tasks.md` → code → test case → review. Mọi tài liệu của một tính năng nằm gọn trong cùng một thư mục.

Plugin này không sinh SRS hay BD. Tuy nhiên, nếu dự án đã có sẵn SRS, BD hoặc tài liệu yêu cầu khác, bạn vẫn có thể đưa vào làm đầu vào cho Gemini.

### Chọn `aidlc` hay `aidlc-lite`

Cả `aidlc` và `aidlc-lite` đều là quy trình triển khai cụ thể của **agentic coding**, cùng theo nguyên tắc: Gemini soạn tài liệu, dừng chờ bạn duyệt, rồi mới viết code.

- **[`aidlc`](https://github.com/bianitech/aidlc-gemini)** là phiên bản hiện tại, dùng được cho cả hệ thống nhiều service/nhiều team lẫn dự án đơn. Với dự án lớn hoặc cần bàn giao tài liệu cho khách hàng, bạn dùng đủ quy trình (SRS, BD, DD theo service, kiến trúc, quyết định kỹ thuật). Với dự án đơn, team nhỏ hoặc làm một mình, chỉ cần bỏ qua các tài liệu tùy chọn là vẫn gọn nhẹ — mà sau này dự án phình to vẫn mở rộng tiếp được trên cùng cấu trúc.
- **`aidlc-lite` (plugin này)** là phiên bản cũ (**legacy**) của `aidlc`, hướng tới dự án đơn, team nhỏ hoặc làm một mình, với ưu điểm là **triển khai và sử dụng đơn giản hơn `aidlc`**. Bạn chỉ cần mô tả dự án một lần trong vài file steering (nghiệp vụ, công nghệ, cấu trúc code), mỗi tính năng gồm 3 file (`requirements.md`, `design.md`, `tasks.md`), còn bug hoặc thay đổi nhỏ dùng một file riêng.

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

Cách chọn nhanh:

- **Bắt đầu dự án mới:** chọn [`aidlc`](https://github.com/bianitech/aidlc-gemini). Nếu là dự án đơn, team nhỏ hoặc làm một mình, chỉ cần bỏ qua các tài liệu tùy chọn.
- **Dự án đơn muốn triển khai và sử dụng thật đơn giản, hoặc đã quen cấu trúc cũ:** có thể chọn `aidlc-lite`.

Mỗi dự án chỉ nên bật **một** trong hai plugin. Nếu bật cả hai, hook sẽ chạy trùng và các skill bị chồng chéo. Hai plugin cũng dùng cấu trúc `docs/` khác nhau và không tự chuyển đổi qua lại. `aidlc` nằm ở repo riêng: [aidlc-gemini](https://github.com/bianitech/aidlc-gemini).

### Các skill

| Skill | Dùng khi |
| --- | --- |
| `spec-dev` | Tạo steering cho dự án; viết `requirements.md` → `design.md` → `tasks.md` rồi code; sửa bug, xử lý CR, làm tính năng nhỏ |
| `testcase` | Tạo test case cho tester từ bất kỳ nguồn yêu cầu nào; xuất file Excel |
| `review` | Review code và tạo report kèm checklist cho dev và Tech Lead |
| `retro` | Tổng hợp các lần bạn sửa output của AI để cập nhật perspective hoặc gửi feedback cho người bảo trì plugin |

Bạn không bắt buộc phải nêu đúng tên skill. Cứ nói tự nhiên như "tạo spec cho màn hình đăng nhập" hay "review code vừa sửa", Gemini sẽ tự chọn skill phù hợp. Chỉ cần nêu thẳng tên skill khi thấy Gemini chọn nhầm, ví dụ "dùng skill `spec-dev` của plugin `aidlc-lite`".

### Đọc thêm tài liệu nào

| Tài liệu | Đọc để làm gì |
| --- | --- |
| [Các loại tài liệu](documents.md) | Hiểu mục đích của từng loại file, biết file nào bắt buộc hay tùy chọn và nên ghi thông tin nào vào đâu |
| [Hướng dẫn sử dụng skill](usage.md) | Nắm cách gọi từng skill trong công việc hằng ngày, xem câu lệnh mẫu và cách tùy biến bằng perspective, retro |

---

## 1. Cài đặt

### 1.1. Yêu cầu

- Google Antigravity (Gemini).
- Node.js để chạy các hook của plugin trong `hooks/aidlc-hooks.js`.
- Python 3 để chạy script kiểm tra tài liệu. Nếu cần xuất test case sang Excel, cài thêm `pip install openpyxl`.

### 1.2. Cài plugin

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

> Chỉ bật một trong hai plugin `aidlc` hoặc `aidlc-lite` cho mỗi dự án: bật cả hai thì hook chạy hai lần và skill trùng chức năng.

### 1.3. Kiểm tra và cập nhật

- Xác nhận **AI-DLC Lite** (`aidlc-lite`) đang bật trên trang **Customizations / Plugins** với đủ 4 skill (`spec-dev`, `testcase`, `review`, `retro`), rules và hooks.
- Có thể chạy thử unit test của hook:

```bash
node --test ~/.gemini/config/plugins/aidlc-lite/hooks/aidlc-hooks.test.js
```

- Khi có bản mới: `git -C ~/.gemini/config/plugins/aidlc-lite pull` (hoặc `git -C .agents/plugins/aidlc-lite pull`).

### 1.4. Rule đi kèm plugin

Khác với bản Claude Code, plugin này đóng gói sẵn cả rule cốt lõi của AIDLC lẫn các rule khuyến nghị trong thư mục `rules/`: `AGENTS.md` (ưu tiên quy trình AIDLC + coi steering là quy chuẩn dự án) cùng `communication.md`, `coding-principles.md`, `context-optimization.md`, `git-safety.md`, `karpathy-coding-guideline.md`. Nếu không cần rule tùy chọn nào, bạn có thể xóa file tương ứng trong `rules/` (giữ lại `AGENTS.md`).

---

## 2. Bắt đầu nhanh

**Bước 1. Tạo bộ tài liệu steering** (chỉ cần làm một lần khi bắt đầu dự án):

```text
Dùng skill spec-dev: tạo steering cho dự án này
```

**Bước 2. Triển khai một tính năng theo quy trình:**

```text
Dùng skill spec-dev: tạo spec cho chức năng quản lý bài viết
Dùng skill spec-dev: triển khai tasks của article-management
Dùng skill testcase: viết test case cho article-management
Dùng skill review: review code vừa làm cho article-management
```

Gemini sẽ tự dừng để bạn duyệt sau mỗi tài liệu và trước khi bắt đầu sửa code. Nên mở một phiên chat mới khi chạy review.

**Khi cần sửa bug hoặc đổi yêu cầu nhỏ**, cứ nói thẳng với Gemini:

```text
fix bug: không lưu được bài viết khi tiêu đề có emoji
```

Để biết cách gọi từng skill cho đúng tình huống và tùy chỉnh theo dự án, xem [Hướng dẫn sử dụng skill](usage.md).

---

## 3. Cấu hình cho dự án

File `aidlc.config.yml` là **tùy chọn**. Nếu không tạo, plugin sẽ dùng các đường dẫn mặc định bên dưới (với dự án mới, nên giữ mặc định). Nếu cần đổi đường dẫn, hãy copy file mẫu [shared/aidlc.config.yml](../../shared/aidlc.config.yml) về thư mục gốc của dự án và chỉ giữ lại các key muốn đổi. Mọi đường dẫn đều tính từ thư mục gốc dự án.

| Key | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `specs_dir` | `docs/specs` | Thư mục chứa toàn bộ spec của các tính năng |
| `steering_dir` | `docs/steering` | Thư mục chứa bộ steering của dự án |
| `template_dir` | `docs/templates` | Thư mục chứa mẫu riêng của dự án: `testcase.xlsx` (xuất Excel), `testcase.md` (cấu trúc test case) |
| `perspective_dir` | `docs/perspectives` | Nơi lưu ghi chú cách làm tài liệu của team — xem cách dùng ở [Perspective](usage.md#7-perspective) |
| `retro_dir` | `docs/retro` | Nơi lưu retro log và feedback cho người bảo trì plugin — xem cách dùng ở [Retro](usage.md#8-retro) |
| `review_impact_analysis` | `false` | Đặt `true` nếu muốn report review luôn có bảng phân tích phạm vi ảnh hưởng |

---

## 4. Cấu trúc thư mục

Sơ đồ dưới đây theo đường dẫn mặc định. Tên trong ngoặc cho biết skill nào tạo ra tài liệu đó.

```text
project-root/
├── aidlc.config.yml                 # [tùy chọn] cấu hình đường dẫn, mục 3
└── docs/
    ├── steering/                    # kiến thức chung của dự án       (spec-dev)
    │   ├── product.md               # trang tổng quan: nghiệp vụ, thuật ngữ, mục lục steering
    │   ├── tech.md                  # tech stack, quy ước code
    │   ├── structure.md             # kiến trúc, cấu trúc thư mục code
    │   └── details/                 # [tùy chọn] tài liệu cho các phần phức tạp
    ├── specs/
    │   └── article-management/      # mỗi tính năng một thư mục spec
    │       ├── requirements.md      # làm gì                          (spec-dev)
    │       ├── design.md            # làm bằng cách nào               (spec-dev)
    │       ├── tasks.md             # các bước thực hiện              (spec-dev)
    │       ├── plan_{plan}.md       # [tùy chọn] Quick Flow cho tính năng nhỏ (spec-dev)
    │       ├── fixbug_{bug}.md      # [tùy chọn] Quick Flow sửa bug   (spec-dev)
    │       ├── cr_{cr}.md           # [tùy chọn] Quick Flow xử lý CR  (spec-dev)
    │       ├── testcases/           # [tùy chọn] test case chạy tay   (testcase)
    │       └── reviews/             # [tùy chọn] report review        (review)
    ├── perspectives/                # [tùy chọn] lưu ý riêng của team cho từng loại tài liệu
    ├── templates/                   # [tùy chọn] mẫu tài liệu và Excel riêng
    └── retro/                       # [tùy chọn] retro log, feedback  (retro)
```

- **Bắt buộc** trong quy trình chuẩn: bộ 3 file steering (`product.md`, `tech.md`, `structure.md`); với mỗi tính năng mới là bộ 3 `requirements.md`, `design.md`, `tasks.md` (hoặc thay bằng 1 file `plan_`, `fixbug_`, `cr_` khi làm việc nhỏ).
- **Tùy chọn:** `aidlc.config.yml`, `details/`, `testcases/`, `reviews/`, `perspectives/`, `templates/` và `retro/` — chỉ tạo khi dự án hoặc tính năng cần.
- Nếu chưa rõ mục đích từng file hoặc không biết nên ghi thông tin nào vào đâu, tra cứu ở [Các loại tài liệu](documents.md).

---

## 5. Hành vi tự động (hook)

Plugin cài sẵn một số hook (`hooks.json`) để nhắc quy trình mà bạn không phải tự nhớ:

| Thời điểm | Plugin làm gì |
| --- | --- |
| Khi bắt đầu phiên (nếu repo đã có `docs/steering/`) | Nạp danh sách file steering và nhắc Gemini đọc trước khi phân tích, thiết kế hay sửa code (quy tắc ưu tiên AIDLC luôn bật qua `rules/AGENTS.md`) |
| Trước khi Gemini sửa code mà chưa đọc steering | Chặn một lần trong phiên và liệt kê các file steering cần đọc trước |
| Cuối lượt có sửa code | Đề xuất chạy review và viết test case nếu thay đổi đủ lớn |
| Cuối lượt có sửa code nhưng cả phiên vẫn chưa đọc steering | Ghi retro log, sau đó đọc steering và rà lại phần vừa sửa |
| Cuối lượt mà Gemini vừa sửa lại file trong phiên có dùng skill `aidlc-lite` | Nếu đó là lần bạn yêu cầu sửa output của skill, ghi [retro log](usage.md#8-retro) để rút kinh nghiệm |

Mỗi đề xuất chỉ hỏi một lần; nếu bạn từ chối, Gemini sẽ không nhắc lại. Các hook chạy ở cuối lượt có thể tốn thêm vài giây xử lý. Nếu muốn tắt toàn bộ hook, hãy tắt plugin **AI-DLC Lite** trên trang Customizations.

---

## 6. FAQ

**Gemini gọi nhầm skill?** Nêu rõ tên skill, ví dụ "dùng skill `spec-dev` của plugin `aidlc-lite`".

**Không thấy plugin?** Kiểm tra thư mục nằm ở `~/.gemini/config/plugins/aidlc-lite` (hoặc `.agents/plugins/aidlc-lite`), có file `plugin.json` và đang bật trên trang Customizations.

**Muốn Gemini chỉ viết bản nháp, chưa đụng vào code?** Gemini luôn dừng lại chờ bạn duyệt sau mỗi tài liệu và trước khi code. Bạn chỉ cần không xác nhận bước tiếp theo là được.

**Dự án đã có tài liệu cũ theo cấu trúc thư mục khác?** Plugin chỉ đọc và ghi theo cấu trúc ở [mục 4](#4-cấu-trúc-thư-mục). Hãy chuyển tài liệu cũ vào `docs/specs/{spec}/` trước khi dùng.

**Steering mâu thuẫn với rule của dự án?** Rule riêng của dự án (`AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, `.agents/rules/`) luôn được ưu tiên; những phần không mâu thuẫn trong steering vẫn áp dụng bình thường.
