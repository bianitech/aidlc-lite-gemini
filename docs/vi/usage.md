# Hướng dẫn sử dụng skill

[← README](README.vi.md) | [Các loại tài liệu](documents.md)

## Mục lục

- [1. Nguyên tắc chung](#1-nguyên-tắc-chung)
- [2. Steering](#2-steering)
- [3. Tính năng mới](#3-tính-năng-mới)
- [4. Fix bug, change request, tính năng nhỏ](#4-fix-bug-change-request-tính-năng-nhỏ)
- [5. Test case](#5-test-case)
- [6. Review](#6-review)
- [7. Perspective](#7-perspective)
- [8. Retro](#8-retro)

## 1. Nguyên tắc chung

- Gemini dừng ở mỗi bước chờ bạn duyệt. Chưa đồng ý thì đừng xác nhận bước tiếp theo.
- Mọi tài liệu của một tính năng nằm chung một thư mục spec. Bạn không nêu tên thì Gemini tìm spec phù hợp, không có thì tạo spec mới và báo tên. Ngoại lệ: review ở repo chưa có thư mục spec thì Gemini hỏi nơi lưu report.
- Mỗi spec có một bộ requirements, design, tasks. Phần việc đủ lớn để triển khai riêng thì tạo spec riêng.
- Tài liệu có sẵn (SRS, BD, BRD, wireframe) có thể đặt trong thư mục spec hoặc đưa trực tiếp cho Gemini.

## 2. Steering

```text
Dùng skill spec-dev: tạo steering cho dự án này
Dùng skill spec-dev: cập nhật tech.md: chuyển từ Jest sang Vitest
```

Gemini phân tích code, README rồi soạn lần lượt `product.md` → `tech.md` → `structure.md`, dừng ở mỗi file. Làm một lần, cập nhật khi dự án thay đổi. Repo chưa có code thì mô tả sản phẩm, actor và stack trong prompt.

## 3. Tính năng mới

```text
Dùng skill spec-dev: tạo spec cho chức năng quản lý bài viết
```

Gemini soạn `requirements.md` → `design.md` → `tasks.md`, **dừng ở mỗi bước chờ bạn xác nhận**. Sau đó:

```text
Dùng skill spec-dev: triển khai tasks của article-management
```

Gemini code theo thứ tự trong `tasks.md`, tick `[x]` từng task, rồi tự kiểm tra và sửa đến khi đạt.

Sửa spec đã có: Gemini sửa tại chỗ, giữ số requirement. File phía sau bị ảnh hưởng chuyển về `draft` để bạn duyệt lại, task đã tick bị ảnh hưởng thì bỏ tick.

## 4. Fix bug, change request, tính năng nhỏ

```text
fix bug: không lưu được bài viết khi tiêu đề có emoji
CR nhỏ: thêm nút sao chép link bài viết
```

Gemini soạn một file (`fixbug_{bug}.md`, `cr_{cr}.md` hoặc `plan_{plan}.md`) trong thư mục spec, chờ bạn duyệt rồi mới code. Phạm vi thực tế lớn hơn dự kiến thì Gemini đề xuất chuyển sang luồng ở mục 3.

Thay đổi rất nhỏ (đổi text, một config; tối đa 2 file, khoảng 20 dòng, không chạm DB, API, luồng nghiệp vụ) thì Gemini sửa thẳng, không tạo file. Tiêu chí đầy đủ: [light-change.md](../../shared/light-change.md).

## 5. Test case

```text
Dùng skill testcase: viết test case cho article-management
Dùng skill testcase: cập nhật test case article-management: câu hỏi số 2 đã có câu trả lời
Dùng skill testcase: xuất excel test case article-management
```

- Gemini đọc mọi nguồn requirement bạn đưa và tài liệu trong thư mục spec. Gửi kèm ảnh mockup thì phát hiện thêm được case từ giao diện.
- Gemini chọn cách chia file (cả spec hoặc theo nhóm nghiệp vụ) và báo lại.
- Có `docs/templates/testcase.xlsx` thì Excel xuất theo mẫu đó.
- Sau khi fix bug: "tạo test case cho bug vừa fix".

## 6. Review

```text
Dùng skill review: review code vừa làm cho article-management
review lại          # sau khi đã sửa theo report
```

- Nên review trong **phiên mới**: phiên vừa viết code khó thấy lỗi của chính nó.
- Report gồm Code Review, Domain Review, Architecture Review; xem [Các loại tài liệu, mục 6](documents.md#6-review-report).
- Phân tích phạm vi ảnh hưởng tắt mặc định; bật bằng `review_impact_analysis: true` trong `aidlc.config.yml`.

## 7. Perspective

Perspective là ghi chú của team về **cách làm** từng loại tài liệu: tập trung vào đâu, mức chi tiết, thuật ngữ, lỗi hay gặp. Gemini đọc file tương ứng ngay trước khi soạn. Không có file thì bỏ qua.

| File trong `docs/perspectives/` | Áp dụng cho |
| --- | --- |
| `steering.md` | `product.md`, `tech.md`, `structure.md` |
| `spec/requirements.md`, `spec/design.md`, `spec/task.md` | requirements, design, tasks |
| `spec/plan.md`, `spec/cr.md`, `spec/fixbug.md` | Quick Flow |
| `testcase.md` | Test case |
| `review.md` | Review report |

Ví dụ `docs/perspectives/review.md`:

```markdown
- Ưu tiên kiểm tra phân quyền ở mọi API thay đổi dữ liệu.
- Query trong vòng lặp luôn là ❌ Required.
- Checklist bổ sung:
  - [ ] Log không chứa số điện thoại, email người dùng.
```

- **Thứ tự ưu tiên khi mâu thuẫn:** yêu cầu của bạn trong phiên → quy tắc bắt buộc của skill → tài liệu requirement, spec, steering → perspective → hướng dẫn mặc định của skill.
- Perspective không phải nguồn yêu cầu nghiệp vụ: Gemini không thêm, bớt requirement dựa trên perspective.
- Skill có thể tự ghi perspective khi cần và luôn báo bạn nội dung đã ghi.

## 8. Retro

Khi bạn sửa, chê hoặc bắt làm lại output của skill aidlc-lite, Gemini tự ghi retro log vào `docs/retro/{ngày}-{session}.yml` mà không hỏi lại. Mỗi issue có nguyên nhân, bài học và đích:

| Nguyên nhân | Đích |
| --- | --- |
| Cách làm riêng của dự án | File perspective tương ứng |
| Skill thiếu chỉ dẫn, hoặc có chỉ dẫn nhưng Gemini không làm theo | `docs/retro/feedback.md` cho plugin owner |
| Chỉ đúng cho tính năng đó, hoặc sai requirement | Chỉ lưu trong log |

Retro log **không** tự đổi perspective. Muốn áp dụng thì chạy:

```text
Dùng skill retro
```

Gemini đọc các issue chưa xử lý (`status: new`), cập nhật perspective, ghi feedback (đã ẩn dữ liệu dự án), rồi đánh dấu `applied` hoặc `skipped` để lần sau không quét lại.
