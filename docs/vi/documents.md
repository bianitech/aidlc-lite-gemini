# Các loại tài liệu

[← README](README.vi.md) | [Hướng dẫn sử dụng skill](usage.md)

Dùng trang này để biết mỗi loại tài liệu trong `aidlc-lite` phục vụ việc gì, file nào bắt buộc hay tùy chọn và nên đặt thông tin vào đâu để tránh viết trùng giữa các file. Các đường dẫn dưới đây theo cấu hình mặc định trong `aidlc.config.yml`, với `{spec}` là tên thư mục của một tính năng.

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

| Tài liệu | Mức độ | Phạm vi | Trả lời câu hỏi | Skill |
| --- | --- | --- | --- | --- |
| `product.md` | Bắt buộc | Dự án | Dự án làm gì, dùng thuật ngữ nào, khi nào đọc file steering nào? | `spec-dev` |
| `tech.md` | Bắt buộc | Dự án | Dùng tech stack, thư viện và quy ước code nào? | `spec-dev` |
| `structure.md` | Bắt buộc | Dự án | Code chia tầng và đặt file ở đâu? | `spec-dev` |
| `details/*.md` | Tùy chọn | Dự án | Những phần phức tạp nào cần nắm kỹ khi đụng tới? | `spec-dev` |
| `requirements.md` | Bắt buộc (tính năng mới) | Tính năng | Tính năng phải làm gì, khi nào coi là đạt? | `spec-dev` |
| `design.md` | Bắt buộc (tính năng mới) | Tính năng | Triển khai kỹ thuật bằng cách nào? | `spec-dev` |
| `tasks.md` | Bắt buộc (tính năng mới) | Tính năng | Code theo thứ tự nào? | `spec-dev` |
| `plan_{plan}.md` | Tùy chọn (Quick Flow — tính năng nhỏ) | Tính năng nhỏ | Làm gì và làm thế nào, gói gọn trong một file | `spec-dev` |
| `fixbug_{bug}.md` | Tùy chọn (Quick Flow — sửa bug) | Một bug | Vì sao lỗi và sửa thế nào? | `spec-dev` |
| `cr_{cr}.md` | Tùy chọn (Quick Flow — CR) | Một thay đổi | Đổi gì so với bản gốc và ảnh hưởng tới đâu? | `spec-dev` |
| Test case | Tùy chọn (nên có cho mỗi tính năng) | Tính năng | Tính năng chạy đúng yêu cầu chưa? | `testcase` |
| Review report | Tùy chọn (nên chạy trước khi merge) | Một lần review | Code đã đủ điều kiện để merge chưa? | `review` |

Các tài liệu phía sau dựa trên tài liệu đứng trước và ghi nguồn vào trường `based-on`:

```mermaid
flowchart LR
  S["Steering"] --> R["requirements.md"]
  R --> D["design.md"] --> T["tasks.md"] --> C["Code"] --> V["Review report (tùy chọn)"]
  R --> TC["Test case (tùy chọn)"]
```

*(Với tính năng nhỏ, sửa bug hoặc CR, bạn dùng Quick Flow — chỉ một file `plan_`, `fixbug_` hoặc `cr_` thay cho bộ ba `requirements.md` → `design.md` → `tasks.md`.)*

---

## 2. Steering

Bộ tài liệu kiến thức chung của dự án, đặt tại `docs/steering/`. Gemini sẽ đọc bộ này trước khi phân tích, thiết kế hay sửa code — kể cả với thay đổi nhỏ. Bạn chỉ cần tạo một lần khi bắt đầu và cập nhật lại khi dự án thay đổi.

Steering chỉ ghi **quy tắc chung**, không liệt kê từng file đang có. Cách kiểm tra nhanh: nếu bạn thêm một tính năng mới theo đúng steering mà không phải sửa lại steering thì tài liệu đang viết đúng mức.

### 2.1. `product.md`

File tổng quan của bộ steering, mô tả nghiệp vụ của dự án và bảng hướng dẫn khi nào cần đọc file steering nào.

- **Ai đọc:** dev, QA và AI agent. Gemini luôn đọc file này đầu tiên.
- **Nội dung:** mục lục steering; tổng quan sản phẩm; danh sách actor; thuật ngữ chuẩn và thuật ngữ cần tránh; phạm vi nghiệp vụ; các quy tắc nghiệp vụ dùng chung; Open Questions.
- **Không ghi vào file này:** tech stack và quy ước code (đặt ở `tech.md`); yêu cầu chi tiết của một tính năng (đặt ở `requirements.md`).

### 2.2. `tech.md`

Tech stack và các tiêu chuẩn lập trình của dự án.

- **Ai đọc:** dev và AI agent mỗi khi viết hoặc sửa code.
- **Nội dung:** công nghệ, công cụ build và các lệnh hay dùng; thư viện được phép dùng; quy ước đặt tên, format, xử lý lỗi và log; các pattern cần tránh; yêu cầu bảo mật; Definition of Done và tiêu chuẩn test.
- **Lưu ý:** sau khi code xong, Gemini sẽ tự chạy các lệnh lint và test ghi trong file này, nên hãy đảm bảo các lệnh đều chạy được.

### 2.3. `structure.md`

Kiến trúc và cách tổ chức thư mục mã nguồn.

- **Ai đọc:** dev và AI agent mỗi khi viết hoặc sửa code.
- **Nội dung:** loại dự án; kiến trúc tổng quan; cây thư mục; trách nhiệm của từng module/tầng; quy tắc import; quy tắc đặt tên file; cấu hình và biến môi trường; log và giám sát; cách dựng khung một tính năng mới.

### 2.4. `details/`

Thư mục **tùy chọn** để tách riêng các chủ đề cụ thể nhưng quan trọng, giúp 3 file steering chính luôn ngắn gọn. Mỗi file tập trung vào một chủ đề, và Gemini chỉ mở khi việc đang làm khớp với cột "Khi nào đọc" trong mục lục steering.

| File mẫu | Nội dung |
| --- | --- |
| `entity-map.md` | Các thực thể chính và quan hệ giữa chúng |
| `core-flows.md` | Các luồng nghiệp vụ cốt lõi |
| `code-examples.md` | Code mẫu cho từng loại thành phần |
| `deployment.md` | Cách build và cấu hình deploy |

---

## 3. Tài liệu tính năng

Đặt tại `docs/specs/{spec}/`, mỗi tính năng một thư mục riêng gồm bộ 3 file. Gemini sẽ soạn lần lượt từng file và dừng lại chờ bạn duyệt trước khi sang bước tiếp theo.

### 3.1. `requirements.md`

Mô tả hệ thống cần làm gì dưới góc nhìn hành vi quan sát được.

- **Khi nào viết:** ở bước đầu của mỗi tính năng mới.
- **Đầu vào:** mô tả của bạn trong chat, hoặc các tài liệu sẵn có (SRS, BD, BRD, ticket, wireframe). Lưu ý: tài liệu có sẵn chỉ là đầu vào, `requirements.md` vẫn cần viết đầy đủ.
- **Nội dung:** giới thiệu; thuật ngữ riêng; phạm vi; từng yêu cầu kèm tiêu chí chấp nhận (acceptance criteria); yêu cầu phi chức năng; tích hợp hệ thống ngoài; Open Questions.
- **Không ghi vào file này:** thiết kế API, bảng DB hay cách code (để ở `design.md`).
- **Lưu ý:** đây là căn cứ để viết test case và nghiệm thu. Hãy đọc kỹ mục Open Questions trước khi duyệt.

### 3.2. `design.md`

Giải pháp kỹ thuật cho các yêu cầu đã được duyệt trong `requirements.md`.

- **Ai đọc:** người trực tiếp code và Tech Lead duyệt hướng kỹ thuật.
- **Đầu vào:** `requirements.md`, bộ steering và mã nguồn hiện tại.
- **Nội dung:** tổng quan giải pháp; cấu trúc dữ liệu và migration; thiết kế API; luồng xử lý; danh sách module/file cần tạo hoặc sửa; xử lý lỗi; bảo mật; hiệu năng; chiến lược test; điểm tích hợp; Open Questions.
- **Không ghi vào file này:** quy ước chung của toàn dự án (đã có ở `tech.md` và `structure.md`).

### 3.3. `tasks.md`

Danh sách các đầu việc cần code theo đúng thứ tự thực hiện.

- **Ai đọc:** AI agent hoặc dev triển khai (kể cả người không tham gia lúc thiết kế).
- **Đầu vào:** `requirements.md` và `design.md` đã được duyệt.
- **Nội dung:** các task chia theo nhóm (dữ liệu, xử lý nghiệp vụ, API, test...) có checkbox; checklist kiểm tra cuối cùng; ghi chú những chỗ phải làm khác kế hoạch ban đầu.
- **Lưu ý:** Gemini sẽ tự đánh dấu `[x]` sau mỗi task hoàn thành, nên khi mở phiên chat mới vẫn tiếp tục làm tiếp được mà không bị mất dấu.

---

## 4. Quick Flow

Dành cho các đầu việc nhỏ: chỉ cần **một file duy nhất** thay cho bộ 3 file ở mục 3, đặt ngay trong `docs/specs/{spec}/`. Gemini vẫn dừng chờ bạn duyệt file này rồi mới sửa code. Nếu khi phân tích thấy phạm vi lớn hơn dự kiến, Gemini sẽ đề xuất chuyển sang bộ 3 file đầy đủ.

### 4.1. `plan_{plan}.md`

Dùng cho tính năng nhỏ chưa cần tách thành bộ 3 file.

- **Nội dung:** mục đích; yêu cầu; thiết kế; danh sách file thay đổi; các bước thực hiện; cách kiểm tra; Open Questions.

### 4.2. `fixbug_{bug}.md`

Ghi nhận quá trình xử lý một bug, từ triệu chứng đến phương án sửa.

- **Ai đọc:** Tech Lead duyệt cách sửa; QA đọc để biết cần kiểm thử lại những gì.
- **Nội dung:** triệu chứng; nguyên nhân gốc; hướng sửa; danh sách file thay đổi; các bước sửa; cách kiểm tra sau khi sửa.
- **Lưu ý:** trước khi duyệt, hãy kiểm tra xem nguyên nhân gốc đã giải thích được hết các triệu chứng hay chưa.

### 4.3. `cr_{cr}.md`

Dùng khi cần thay đổi hành vi của một tính năng đang chạy.

- **Ai đọc:** người duyệt CR (PM, khách hàng); dev và QA đọc để biết chính xác phần nào thay đổi.
- **Nội dung:** yêu cầu thay đổi; phân tích phạm vi ảnh hưởng; thiết kế; danh sách file thay đổi; các bước thực hiện; cách kiểm tra.

---

## 5. Test case

Bộ kịch bản để tester kiểm thử thủ công.

- **Vị trí:** `docs/specs/{spec}/testcases/{name}.md`, khi xuất Excel sẽ tạo file `{name}-{version}.xlsx`.
- **Đầu vào:** bất kỳ nguồn yêu cầu nào bạn có (`requirements.md`, SRS, ticket, URL, mockup, hoặc mô tả trực tiếp trong prompt).
- **Nội dung:** tóm tắt yêu cầu; Open Questions; cách bao phủ kiểm thử; danh sách test case gắn mức ưu tiên P0–P3. Test case chia thành 8 nhóm: Navigation, Permission, UI, State / Flow, Logic, Performance, Security, Impact.
- **Không ghi vào tài liệu này:** unit test hay test tự động trong code (thuộc `spec-dev`).
- **Lưu ý:** những điểm chưa rõ sẽ nằm trong Open Questions và tạm chưa có test case. Khi có câu trả lời, chỉ cần nhắn để Gemini cập nhật bổ sung.

---

## 6. Review report

Kết quả review code cho một chức năng hoặc đợt thay đổi, lưu tại `docs/specs/{spec}/reviews/`.

| Phần | Người xử lý | Nội dung |
| --- | --- | --- |
| Code Review | Dev | Các lỗi AI phát hiện được trong code |
| Domain Review | Dev | Checklist những điểm nghiệp vụ để dev tự kiểm tra |
| Architecture Review | Tech Lead (hoặc dev nếu làm một mình) | Checklist các rủi ro ở góc nhìn toàn hệ thống |

Tên file được đặt tự động theo phạm vi review:

| Phạm vi | Định dạng tên file |
| --- | --- |
| Một chức năng | `{tên-chức-năng}-YYMMDD-HHmm.md` |
| Toàn bộ spec | `full-...` |
| Theo `plan_{plan}.md` | `plan-{plan}-...` |
| Theo CR hoặc sửa bug | `cr-{cr}-...`, `fixbug-{bug}-...` |

Khi chạy review lại sau khi sửa code, Gemini sẽ cập nhật ngay trên chính report cũ và giữ lại lịch sử từng lần review.

---

## 7. Góc nhìn và người đọc

Mỗi loại tài liệu được Gemini soạn theo một góc nhìn cố định, hướng tới đúng nhóm người đọc cần dùng nó. Nếu dự án của bạn có nhóm người đọc khác, hãy ghi chú thêm vào file perspective tương ứng.

| Tài liệu | Góc nhìn khi soạn | Người đọc chính | Người đọc phụ | Dùng để | Người đọc đã biết gì |
| --- | --- | --- | --- | --- | --- |
| `tech.md`, `structure.md` | Tech Lead, Architect mô tả hiện trạng | Dev | AI agent, Tech Lead dự án khác | Code đúng chuẩn của dự án | Đã biết tech stack; chưa biết kiến trúc và quy ước riêng của dự án |
| `product.md` | BA, PO mô tả nghiệp vụ | Dev | AI agent, QA | Nắm nghiệp vụ trước khi đọc spec và viết code | Đã biết tech stack; chưa biết nghiệp vụ (domain) |
| `requirements.md` | BA mô tả hành vi quan sát được | Dev, AI thực hiện | QA | Biết chính xác phải làm gì và tiêu chí chấp nhận | Đã đọc steering; chưa biết yêu cầu của tính năng |
| `design.md` | Senior dev | Dev, AI thực hiện | Tech Lead | Code đúng thiết kế; duyệt phương án kỹ thuật | Đã đọc steering, `requirements.md`; đã biết codebase |
| `tasks.md` | Tech Lead giao việc | AI agent, dev thực hiện | — | Làm lần lượt từng task và biết khi nào hoàn thành | Chỉ dựa vào steering, `requirements.md`, `design.md` |
| `plan_{plan}.md` | Dev đề xuất cách làm | Người duyệt plan | AI thực hiện | Duyệt phương án rồi triển khai | Đã biết codebase và yêu cầu; chưa biết cách làm được chọn |
| `fixbug_{bug}.md` | Dev điều tra lỗi | Tech Lead | QA | Duyệt cách sửa; biết cần kiểm thử lại gì | Đã biết hệ thống; chưa biết chi tiết bug và nguyên nhân |
| `cr_{cr}.md` | BA, dev mô tả thay đổi | Người duyệt CR | Dev, QA | Quyết định duyệt CR; biết phần nào thay đổi | Đã biết spec gốc; chưa biết nội dung thay đổi |
| Test case | QA thao tác như người dùng cuối | Tester | Dev, khách hàng | Thực hiện từng bước và đối chiếu kết quả | Biết cách dùng ứng dụng; không cần biết code |
| Review report | Reviewer | Dev, Tech Lead | — | Sửa lỗi, tự kiểm tra và quyết định merge | Dev biết code; người review biết hệ thống nhưng có thể chưa đọc hết diff |
