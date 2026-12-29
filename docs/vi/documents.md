# Các loại tài liệu

[← README](README.vi.md) | [Hướng dẫn sử dụng skill](usage.md)

Mỗi mục dưới đây cho biết một loại tài liệu trả lời câu hỏi gì, nằm ở đâu, ai viết, ai đọc và gồm những gì. Đường dẫn dùng giá trị mặc định của `aidlc.config.yml`; `{spec}` là tên thư mục của một tính năng.

## Mục lục

- [1. Bảng tra nhanh](#1-bảng-tra-nhanh)
- [2. Steering](#2-steering): [product.md](#21-productmd), [tech.md](#22-techmd), [structure.md](#23-structuremd), [details/](#24-details)
- [3. Tài liệu tính năng](#3-tài-liệu-tính-năng): [requirements.md](#31-requirementsmd), [design.md](#32-designmd), [tasks.md](#33-tasksmd)
- [4. Quick Flow](#4-quick-flow): [plan](#41-plan_planmd), [fixbug](#42-fixbug_bugmd), [cr](#43-cr_crmd)
- [5. Test case](#5-test-case)
- [6. Review report](#6-review-report)
- [7. Góc nhìn và người đọc](#7-góc-nhìn-và-người-đọc)

---

## 1. Bảng tra nhanh

| Tài liệu | Phạm vi | Trả lời câu hỏi | Skill |
| --- | --- | --- | --- |
| `product.md` | Dự án | Dự án làm gì, thuật ngữ nào đúng, đọc file steering nào? | `spec-dev` |
| `tech.md` | Dự án | Dùng stack, thư viện, quy ước code nào? | `spec-dev` |
| `structure.md` | Dự án | Code chia tầng, đặt file ở đâu? | `spec-dev` |
| `details/*.md` | Dự án | Case cụ thể nào cần biết khi chạm tới? | `spec-dev` |
| `requirements.md` | Tính năng | Phải làm gì, khi nào coi là đạt? | `spec-dev` |
| `design.md` | Tính năng | Làm bằng cách nào? | `spec-dev` |
| `tasks.md` | Tính năng | Làm theo thứ tự nào? | `spec-dev` |
| `plan_{plan}.md` | Tính năng nhỏ | Làm gì, làm thế nào, gộp trong một file | `spec-dev` |
| `fixbug_{bug}.md` | Một bug | Vì sao lỗi, sửa thế nào? | `spec-dev` |
| `cr_{cr}.md` | Một thay đổi | Đổi gì so với bản gốc, ảnh hưởng tới đâu? | `spec-dev` |
| Test case | Tính năng | Tính năng đúng yêu cầu chưa? | `testcase` |
| Review report | Một lần review | Code merge được chưa? | `review` |

Tài liệu sau dựa vào tài liệu trước và ghi nguồn ở `based-on`:

```mermaid
flowchart LR
  S["Steering"] --> R["requirements.md"]
  R --> D["design.md"] --> T["tasks.md"] --> C["Code"] --> V["Review report"]
  R --> TC["Test case"]
```

---

## 2. Steering

Kiến thức chung của dự án, đặt ở `docs/steering/`. Gemini đọc trước khi phân tích, thiết kế hoặc sửa code, kể cả thay đổi nhỏ. Tạo một lần, cập nhật khi dự án thay đổi.

Steering ghi **quy luật**, không liệt kê hiện trạng. Phép thử: thêm một tính năng theo đúng steering thì steering vẫn đúng mà không phải sửa.

### 2.1. `product.md`

Điểm vào của steering: nghiệp vụ của dự án và bảng chỉ dẫn khi nào đọc file nào.

- **Ai đọc:** dev, QA, AI agent. Gemini luôn đọc file này.
- **Nội dung:** bản đồ steering; tổng quan sản phẩm; actor; thuật ngữ đúng và thuật ngữ không dùng; phạm vi nghiệp vụ; rule nghiệp vụ dùng chung; Open Questions.
- **Không thuộc file này:** stack, quy ước code (`tech.md`); yêu cầu của một tính năng (`requirements.md`).

### 2.2. `tech.md`

Stack và tiêu chuẩn code.

- **Ai đọc:** dev, AI agent, mỗi khi viết hoặc sửa code.
- **Nội dung:** stack, công cụ build, lệnh; thư viện được dùng; quy ước đặt tên, format, xử lý lỗi, log; pattern bị cấm; tiêu chuẩn bảo mật; Definition of Done; tiêu chuẩn test.
- **Lưu ý:** Gemini chạy lệnh lint, test ghi ở đây sau khi code, nên lệnh phải chạy được.

### 2.3. `structure.md`

Kiến trúc và cấu trúc thư mục code.

- **Ai đọc:** dev, AI agent, mỗi khi viết hoặc sửa code.
- **Nội dung:** loại dự án; kiến trúc tổng quan; cấu trúc thư mục; trách nhiệm từng module, từng tầng; quy tắc import; đặt tên file; cấu hình và môi trường; log và giám sát; cách dựng khung tính năng mới.

### 2.4. `details/`

Case cụ thể nhưng quan trọng, tách riêng để ba file trên ngắn gọn. Không bắt buộc, mỗi file một chủ đề. Gemini chỉ đọc khi việc đang làm khớp cột "Khi nào đọc" trong bản đồ steering.

| File mẫu | Nội dung |
| --- | --- |
| `entity-map.md` | Entity và quan hệ |
| `core-flows.md` | Luồng nghiệp vụ chính |
| `code-examples.md` | Code mẫu cho từng loại thành phần |
| `deployment.md` | Build, file deploy |

---

## 3. Tài liệu tính năng

Đặt ở `docs/specs/{spec}/`, mỗi tính năng một thư mục và một bộ ba file. Gemini soạn lần lượt, dừng ở mỗi file chờ bạn duyệt.

### 3.1. `requirements.md`

Hệ thống phải làm gì, mô tả bằng hành vi quan sát được.

- **Khi nào viết:** đầu mỗi tính năng.
- **Input:** mô tả của bạn, hoặc tài liệu có sẵn (SRS, BD, BRD, ticket, wireframe). Tài liệu có sẵn chỉ là input: `requirements.md` vẫn viết đầy đủ.
- **Nội dung:** giới thiệu; thuật ngữ riêng; phạm vi; từng requirement kèm tiêu chí chấp nhận; yêu cầu phi chức năng; tích hợp ngoài; Open Questions.
- **Không thuộc file này:** API, bảng, cách code (`design.md`).
- **Lưu ý:** đây là căn cứ để viết test case và để nghiệm thu. Đọc kỹ Open Questions trước khi duyệt.

### 3.2. `design.md`

Giải pháp kỹ thuật cho các requirement đã duyệt.

- **Ai đọc:** người sẽ code; tech lead duyệt hướng kỹ thuật.
- **Input:** `requirements.md`, steering, code hiện tại.
- **Nội dung:** tổng quan; dữ liệu và migration; API; luồng xử lý; module, file cần tạo hoặc sửa; xử lý lỗi; bảo mật; hiệu năng; chiến lược test; điểm tích hợp; Open Questions.
- **Không thuộc file này:** quy ước chung của dự án (`tech.md`, `structure.md`).

### 3.3. `tasks.md`

Danh sách việc để code theo thứ tự.

- **Ai đọc:** AI agent hoặc dev thực hiện, người không có mặt lúc soạn.
- **Input:** `requirements.md`, `design.md` đã duyệt.
- **Nội dung:** task chia nhóm (dữ liệu, xử lý nghiệp vụ, API, test...) kèm checkbox; checklist kiểm tra cuối; ghi chú chỗ làm khác kế hoạch.
- **Lưu ý:** Gemini tick `[x]` khi xong từng task, nên mở phiên mới vẫn làm tiếp được.

---

## 4. Quick Flow

Cho việc nhỏ: một file duy nhất thay cho bộ ba ở mục 3, đặt cùng thư mục `docs/specs/{spec}/`. Gemini chờ bạn duyệt file rồi mới code. Phạm vi thực tế lớn hơn dự kiến thì Gemini đề xuất chuyển sang bộ ba file.

### 4.1. `plan_{plan}.md`

Tính năng nhỏ chưa cần bộ ba file.

- **Nội dung:** mục đích; yêu cầu; thiết kế; file thay đổi; các bước; cách kiểm tra; Open Questions.

### 4.2. `fixbug_{bug}.md`

Một bug, từ hiện tượng tới cách sửa.

- **Ai đọc:** tech lead duyệt cách sửa; QA biết cần test lại gì.
- **Nội dung:** triệu chứng; nguyên nhân gốc; giải pháp; file thay đổi; các bước sửa; kiểm tra sau khi sửa.
- **Lưu ý:** khi duyệt, xem nguyên nhân gốc đã giải thích hết triệu chứng chưa.

### 4.3. `cr_{cr}.md`

Đổi hành vi của phần đã có.

- **Ai đọc:** người duyệt CR (PM, khách hàng); dev, QA biết cái gì đổi.
- **Nội dung:** yêu cầu thay đổi; phân tích ảnh hưởng; thiết kế; file thay đổi; các bước; cách kiểm tra.

---

## 5. Test case

Kịch bản để tester chạy tay.

- **Vị trí:** `docs/specs/{spec}/testcases/{name}.md`, xuất Excel thành `{name}-{version}.xlsx`.
- **Input:** bất kỳ nguồn requirement nào: `requirements.md`, SRS, ticket, URL, mockup, mô tả trong prompt.
- **Nội dung:** tóm tắt yêu cầu; Open Questions; chiến lược bao phủ; danh sách test case có mức ưu tiên P0–P3. Test case chia 8 nhóm: Navigation, Permission, UI, State / Flow, Logic, Performance, Security, Impact.
- **Không thuộc tài liệu này:** test tự động trong code (`spec-dev`).
- **Lưu ý:** điểm chưa rõ nằm ở Open Questions và chưa có test case. Có câu trả lời thì yêu cầu Gemini cập nhật.

---

## 6. Review report

Kết quả review code, đặt ở `docs/specs/{spec}/reviews/`.

| Phần | Người dùng | Nội dung |
| --- | --- | --- |
| Code Review | Dev | Lỗi AI tìm thấy |
| Domain Review | Dev | Checklist dev tự kiểm |
| Architecture Review | Tech lead, hoặc dev khi không dùng MR | Checklist ở góc nhìn hệ thống |

Tên file theo phạm vi review:

| Phạm vi | Tên file |
| --- | --- |
| Một chức năng | `{tên-chức-năng}-YYMMDD-HHmm.md` |
| Toàn bộ spec | `full-...` |
| Theo `plan_{plan}.md` | `plan-{plan}-...` |
| Theo CR, fix bug | `cr-{cr}-...`, `fixbug-{bug}-...` |

Review lại thì Gemini cập nhật đúng report đó và giữ lịch sử từng lần.

---

## 7. Góc nhìn và người đọc

Mỗi tài liệu được viết từ một góc nhìn, cho một nhóm người đọc, để họ làm một việc cụ thể. Dự án có người đọc khác thì ghi vào file perspective tương ứng.

| Tài liệu | Viết ở góc nhìn | Người đọc chính | Người đọc phụ | Dùng để | Người đọc đã biết gì |
| --- | --- | --- | --- | --- | --- |
| `tech.md`, `structure.md` | Tech lead, architect mô tả hiện trạng | Dev | AI agent, tech lead dự án khác | Code đúng chuẩn dự án | Biết stack; chưa biết kiến trúc và quy ước của dự án |
| `product.md` | BA, PO mô tả nghiệp vụ | Dev | AI agent, QA | Hiểu nghiệp vụ trước khi đọc spec, viết code | Biết stack; chưa biết domain |
| `requirements.md` | BA; mô tả hành vi quan sát được | Dev, AI thực hiện | QA | Biết phải làm gì và tiêu chí chấp nhận | Đã đọc steering; chưa biết yêu cầu của tính năng |
| `design.md` | Senior dev | Dev, AI thực hiện | Tech lead | Code đúng thiết kế; duyệt hướng kỹ thuật | Đã đọc steering, `requirements.md`; biết codebase |
| `tasks.md` | Tech lead giao việc | AI agent, dev thực hiện | — | Làm từng task theo thứ tự, biết khi nào xong | Chỉ có steering, `requirements.md`, `design.md` |
| `plan_{plan}.md` | Dev đề xuất cách làm | Người duyệt plan | AI thực hiện | Duyệt cách làm rồi thực hiện | Biết codebase và yêu cầu; chưa biết cách làm được chọn |
| `fixbug_{bug}.md` | Dev điều tra | Tech lead | QA | Duyệt cách sửa; biết test lại gì | Biết hệ thống; chưa biết bug và nguyên nhân |
| `cr_{cr}.md` | BA, dev mô tả thay đổi | Người duyệt CR | Dev, QA | Quyết định duyệt; biết cái gì đổi | Biết spec gốc; chưa biết nội dung thay đổi |
| Test case | QA; thao tác như người dùng cuối | Tester | Dev, khách hàng | Làm từng bước, so kết quả | Biết dùng ứng dụng; không biết code |
| Review report | Reviewer | Dev, tech lead | — | Sửa lỗi, tự kiểm, quyết định merge | Dev biết code; người review biết hệ thống, có thể chưa đọc diff |
