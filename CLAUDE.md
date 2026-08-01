# CLAUDE.md

File này cung cấp hướng dẫn cho Claude Code (claude.ai/code) khi làm việc với mã nguồn trong repository này.

## Tổng quan dự án

Website marketing tĩnh (thuần HTML/CSS, không có công cụ build, không có `package.json`) cho **M&A Art Tiles**, một công ty gốm kiến trúc thủ công tại TP. Hồ Chí Minh, Việt Nam. Toàn bộ nội dung trang bằng tiếng Việt (`lang="vi"`). Các trang được convert từ thiết kế Figma sang HTML/CSS thuần (không dùng React/Vue hay framework nào khác).

## Tiêu chuẩn bắt buộc

Đây là các yêu cầu chất lượng cho mọi trang/HTML/CSS mới hoặc được chỉnh sửa trong dự án — không chỉ là mô tả hiện trạng:

**Chuẩn SEO:**
- Mỗi trang phải có `<title>`, `meta description`, `canonical` riêng và không trùng nội dung giữa các trang.
- Chỉ một thẻ `<h1>` duy nhất mỗi trang; heading phải theo đúng thứ bậc (không nhảy cấp H1 → H3).
- Dùng thẻ HTML5 ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`) thay vì lạm dụng `div` khi có thể.
- Mọi `<img>` phải có `alt` mô tả nội dung thật (không để trống trừ ảnh trang trí thuần túy dùng `aria-hidden`).
- Giữ đầy đủ Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`) cho mỗi trang.

**Chuẩn AEO (Answer Engine Optimization):**
- Mỗi trang cần structured data JSON-LD (`schema.org`) đúng loại nội dung: `LocalBusiness` cho trang chủ, `CollectionPage` + `ItemList` cho trang danh sách (product/project).
- Phần FAQ (hiện có ở `index.html`) nên có `FAQPage` schema đi kèm — **hiện chưa có, đây là phần còn thiếu cần bổ sung khi động vào section này**.
- Nội dung trả lời câu hỏi (FAQ, mô tả sản phẩm...) nên viết rõ ràng, tự chứa ý nghĩa (không phụ thuộc ngữ cảnh trước đó) để answer engine trích dẫn được.

**Chuẩn CSS sạch & kế thừa:**
- Biến dùng chung (màu, font, spacing, breakpoint) khai báo một lần trong `:root` của `public/css/style.css`, các file CSS khác chỉ tham chiếu qua `var(--...)`, không hard-code lại giá trị.
- Không được trùng lặp rule giữa các file. Mỗi file CSS có vai trò riêng biệt, không chồng chéo:
  - `style.css` — biến toàn cục + style dùng chung nhiều trang (header/footer/nav).
  - `hero.css` — chỉ style riêng cho các section của `index.html`.
  - `project.css` — chỉ style riêng cho `product.html`/`project.html`, không lặp lại thứ đã có ở `style.css`.
- Class nên đặt tên rõ nghĩa, nhất quán (ưu tiên kiểu BEM hoặc tên theo chức năng), tránh giữ nguyên slug tự sinh từ công cụ export Figma khi đã có cơ hội chỉnh sửa.
- Khi thêm section/page mới, kiểm tra biến/class đã có trước khi tạo mới để tránh lặp.

## Phát triển

Repo này không có bước build, package manager, linter hay bộ test nào. Để làm việc với nó:

- Mở trực tiếp các file `.html` bằng trình duyệt, hoặc chạy thư mục này bằng một static file server bất kỳ (ví dụ `npx serve .` hoặc extension "Live Server" của VS Code) để các đường dẫn tương đối được resolve đúng.
- Chỉnh sửa thuần HTML/CSS — reload trình duyệt để xem thay đổi.

## Cấu trúc

- `index.html` — trang chủ. Layout dài, thiết kế riêng biệt hoàn toàn (hero, số liệu trust, phần factory-backed, teaser bảng men, sản phẩm/dự án nổi bật, case studies, FAQ, CTA liên hệ). **Không** load Bootstrap.
- `product.html` / `project.html` — các trang danh sách ("Sản phẩm" / "Dự án"). Xây dựng trên nền Bootstrap 5.3.3 (load qua CDN) với nav lọc category đơn giản + lưới ảnh. Ảnh trong lưới hiện là placeholder từ `picsum.photos`, chưa phải nội dung chính thức.
- `public/css/style.css` — style dùng chung toàn site: CSS custom properties (màu/font), header/footer, nav cố định hiệu ứng glassmorphism, và style grid/card cho các trang dùng Bootstrap (product/project).
- `public/css/hero.css` (~41KB) — style riêng cho từng section của `index.html`. Tên class (ví dụ `divhero-visual`, `divpos-item2`) là slug tự sinh từ công cụ export thiết kế, không phải BEM viết tay — theo tiêu chuẩn CSS ở trên, nên đổi tên dần khi chỉnh sửa section liên quan.
- `public/css/project.css` — **hiện đang trùng lặp** một phần rule đã có sẵn trong `style.css` (style cho project-card/category-link) — vi phạm tiêu chuẩn "không trùng lặp" ở trên, cần dọn khi có dịp chạm vào file này.
- `public/fonts/` — font tự host (Google Sans Code, MA Clayton, Manrope). Chỉ **MA Clayton** thực sự có `@font-face` local (trong `style.css`); Manrope và Google Sans Code vẫn được load qua thẻ `<link>` Google Fonts CDN trong `<head>` của từng trang, dù đã có file variable-font local nhưng không được dùng — nên thống nhất một cách load font duy nhất khi dọn dẹp.
- `public/images/{header,footer,home}/` — tài nguyên ảnh của trang, phần lớn là tên file export từ Figma (`@2x`, dấu cách, hậu tố hash).

## Những điều cần lưu ý khi chỉnh sửa

- Mỗi trang tự lặp lại `<head>` riêng (SEO meta tags, Open Graph, JSON-LD schema.org) và toàn bộ markup header/footer — không có cơ chế templating/include, nên mọi thay đổi cấu trúc header/footer/SEO đều phải sửa tay lặp lại ở cả `index.html`, `product.html`, và `project.html`.
- `index.html` có nhiều link CTA (`Gửi Brief Dự Án`, `Xin Bảng Men Đầy Đủ`, "Hỏi về case tương tự") đang trỏ tới `http://127.0.0.1:19585/__h2d_index.html#contact` — đây là URL preview còn sót lại từ công cụ thiết kế local, không phải đích thật. Nên gắn cờ/sửa lại thay vì coi đó là chủ đích.
- Link điều hướng nội bộ chưa nhất quán: một số dùng đường dẫn root-relative chưa tồn tại dưới dạng file thật (`/gioi-thieu`, `/lien-he`, `/tin-tuc`, v.v. — có thể dự định dùng cho router phía server trong tương lai), trong khi link "Sản phẩm"/"Dự án" lại dùng đường dẫn tương đối như `../maianh_ui/product.html`. Đừng mặc định các link root-relative là bị hỏng — chúng có thể là placeholder có chủ đích cho bản deploy có router sau này.
- Link liên hệ thật ra bên ngoài: `mailto:sales@maianharttiles.com` và `https://zalo.me/maartiles`. Các link mạng xã hội (Facebook/Instagram/LinkedIn) là URL placeholder gốc, chưa phải profile thật của thương hiệu.
