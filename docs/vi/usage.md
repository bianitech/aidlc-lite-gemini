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

- Gemini luôn dừng lại sau mỗi bước để chờ bạn duyệt. Nếu chưa đồng ý với nội dung vừa soạn, đừng xác nhận bước tiếp theo — hãy nhắn điểm cần sửa trước.
- Mọi tài liệu của một tính năng được gom chung trong một thư mục spec. Nếu bạn không nêu tên spec, Gemini sẽ tự tìm thư mục phù hợp; chưa có thì tạo mới và báo lại tên đã chọn. Ngoại lệ duy nhất là khi chạy review ở repo chưa có thư mục spec nào, Gemini sẽ hỏi bạn muốn lưu report ở đâu.
- Mỗi spec có một bộ `requirements.md`, `design.md`, `tasks.md`. Phần việc nào đủ lớn để triển khai độc lập thì nên tách thành một spec riêng.
- Nếu đã có sẵn tài liệu (SRS, BD, BRD, wireframe), bạn có thể đặt thẳng vào thư mục spec hoặc gửi trực tiếp cho Gemini làm đầu vào.

## 2. Steering

Dùng lệnh này một lần khi mới đưa plugin vào dự án, và chạy lại mỗi khi dự án đổi công nghệ hoặc kiến trúc:

```text
Dùng skill spec-dev: tạo steering cho dự án này
Dùng skill spec-dev: cập nhật tech.md: chuyển từ Jest sang Vitest
```

Gemini sẽ đọc mã nguồn và README hiện có, rồi soạn lần lượt `product.md` → `tech.md` → `structure.md`, dừng lại chờ bạn duyệt sau mỗi file. Nếu repo chưa có code, bạn chỉ cần mô tả sản phẩm, các nhóm người dùng (actor) và tech stack ngay trong prompt.

## 3. Tính năng mới

Bắt đầu một tính năng mới bằng cách tạo bộ spec:

```text
Dùng skill spec-dev: tạo spec cho chức năng quản lý bài viết
```

Gemini sẽ soạn lần lượt `requirements.md` → `design.md` → `tasks.md`, **dừng ở mỗi bước để chờ bạn xác nhận**. Sau khi duyệt xong, chạy lệnh triển khai:

```text
Dùng skill spec-dev: triển khai tasks của article-management
```

Gemini sẽ code theo đúng thứ tự trong `tasks.md`, đánh dấu `[x]` sau mỗi task hoàn thành, rồi tự chạy kiểm tra và sửa cho tới khi đạt.

Khi cần sửa một spec đã có: Gemini sửa trực tiếp trên file và giữ nguyên số thứ tự của các yêu cầu. Những file phía sau bị ảnh hưởng sẽ tự chuyển về trạng thái `draft` để bạn duyệt lại, và các task đã tick `[x]` bị ảnh hưởng cũng sẽ được bỏ tick.

## 4. Fix bug, change request, tính năng nhỏ

Với những đầu việc nhỏ, bạn cứ mô tả thẳng với Gemini:

```text
fix bug: không lưu được bài viết khi tiêu đề có emoji
CR nhỏ: thêm nút sao chép link bài viết
```

Gemini sẽ soạn một file duy nhất (`fixbug_{bug}.md`, `cr_{cr}.md` hoặc `plan_{plan}.md`) trong thư mục spec, dừng chờ bạn duyệt rồi mới sửa code. Nếu khi đọc code thấy phạm vi lớn hơn dự kiến, Gemini sẽ đề xuất chuyển sang luồng đầy đủ ở mục 3.

Riêng các sửa đổi cực nhỏ (như đổi câu chữ hoặc chỉnh một dòng config, tối đa 2 file, khoảng 20 dòng, không chạm DB, API hay luồng nghiệp vụ), Gemini sẽ sửa thẳng mà không tạo file. Nếu cần kiểm tra chính xác điều kiện nào được sửa thẳng, xem [light-change.md](../../shared/light-change.md).

## 5. Test case

Dùng để tạo và cập nhật bộ test case chạy tay cho tester:

```text
Dùng skill testcase: viết test case cho article-management
Dùng skill testcase: cập nhật test case article-management: câu hỏi số 2 đã có câu trả lời
Dùng skill testcase: xuất excel test case article-management
```

- Gemini đọc mọi nguồn yêu cầu bạn gửi kèm cũng như tài liệu sẵn có trong thư mục spec. Nếu gửi thêm ảnh mockup, Gemini sẽ phát hiện được thêm các kịch bản kiểm thử giao diện.
- Gemini tự quyết định nên gộp vào một file hay tách theo nhóm nghiệp vụ rồi báo lại cho bạn.
- Nếu dự án có file mẫu `docs/templates/testcase.xlsx`, lệnh xuất Excel sẽ dùng đúng biểu mẫu đó.
- Sau khi dev sửa bug, bạn có thể nhắn: "tạo test case cho bug vừa fix".

## 6. Review

Nên mở một **phiên chat mới** để chạy review, vì phiên vừa viết code thường dễ bỏ sót lỗi của chính mình:

```text
Dùng skill review: review code vừa làm cho article-management
review lại          # chạy sau khi đã sửa code theo report
```

- Report gồm 3 phần: Code Review, Domain Review và Architecture Review (để hiểu rõ từng phần dùng để làm gì và ai xử lý, xem [Các loại tài liệu — mục 6](documents.md#6-review-report)).
- Mặc định tính năng phân tích phạm vi ảnh hưởng đang tắt; nếu muốn bật cho mọi lần review, đặt `review_impact_analysis: true` trong `aidlc.config.yml`.

## 7. Perspective

Perspective là nơi ghi lại lưu ý riêng của team về **cách làm** từng loại tài liệu (nên tập trung vào gì, mức độ chi tiết, thuật ngữ, lỗi hay gặp). Gemini sẽ đọc file tương ứng ngay trước khi soạn; nếu không có file thì bỏ qua.

| File trong `docs/perspectives/` | Áp dụng cho |
| --- | --- |
| `steering.md` | `product.md`, `tech.md`, `structure.md` |
| `spec/requirements.md`, `spec/design.md`, `spec/task.md` | `requirements.md`, `design.md`, `tasks.md` |
| `spec/plan.md`, `spec/cr.md`, `spec/fixbug.md` | Quick Flow (`plan_`, `cr_`, `fixbug_`) |
| `testcase.md` | Test case |
| `review.md` | Review report |

Ví dụ nội dung `docs/perspectives/review.md`:

```markdown
- Ưu tiên kiểm tra phân quyền ở mọi API thay đổi dữ liệu.
- Query trong vòng lặp luôn là ❌ Required.
- Checklist bổ sung:
  - [ ] Log không chứa số điện thoại, email người dùng.
```

- **Thứ tự ưu tiên khi có mâu thuẫn:** yêu cầu trực tiếp của bạn trong phiên → quy tắc bắt buộc của skill → tài liệu requirement, spec, steering → perspective → hướng dẫn mặc định của skill.
- Perspective không phải nguồn yêu cầu nghiệp vụ: Gemini không dựa vào perspective để tự thêm hay bớt requirement.
- Khi cần, skill có thể tự bổ sung vào perspective và sẽ luôn báo lại nội dung vừa ghi.

## 8. Retro

Mỗi khi bạn sửa lại, chê hoặc yêu cầu làm lại output của skill `aidlc-lite`, Gemini sẽ tự ghi nhận vào `docs/retro/{ngày}-{session}.yml` mà không làm phiền hỏi lại. Mỗi vấn đề được phân loại theo nguyên nhân và đích xử lý:

| Nguyên nhân | Đích xử lý |
| --- | --- |
| Cách làm đặc thù của dự án | Cập nhật vào file perspective tương ứng |
| Skill thiếu chỉ dẫn, hoặc có chỉ dẫn nhưng Gemini không làm theo | Ghi vào `docs/retro/feedback.md` để gửi người bảo trì plugin |
| Chỉ xảy ra riêng ở tính năng đó, hoặc do sai requirement ban đầu | Chỉ lưu lại trong log |

Retro log **không** tự động sửa perspective. Khi muốn rà soát và áp dụng, chạy:

```text
Dùng skill retro
```

Gemini sẽ đọc các mục chưa xử lý (`status: new`), cập nhật perspective, ghi feedback (đã lược bỏ dữ liệu nhạy cảm của dự án), rồi đánh dấu `applied` hoặc `skipped` để lần sau không quét lại.
