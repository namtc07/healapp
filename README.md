# HealthApp Frontend

# ~ English below ~


Ứng dụng React tái hiện giao diện HealthApp theo bài test Frontend. Mục tiêu: bám sát thiết kế Figma cho ba trang (Top, My Record, Column), mô phỏng API bằng dữ liệu mock và tách biệt logic khỏi phần hiển thị để dễ bảo trì.

## Tính năng chính

- **Top Page**: vòng tròn thành tích, biểu đồ cân nặng/tỷ lệ mỡ, các nút hexagon và lịch sử bữa ăn.
- **My Record**: shortcut tới từng nhóm bản ghi, biểu đồ thể trạng, danh sách bài tập và nhật ký.
- **Column Page**: danh sách bài viết sức khỏe, truy cập được kể cả khi chưa đăng nhập theo yêu cầu đề bài.
- **Đăng nhập mock**: form đăng nhập dùng endpoint giả lập, lưu trạng thái vào `localStorage`, điều khiển hiển thị header.

## Kiến trúc & Công nghệ

- **Stack**: React 18, Vite 5, React Router 6, TailwindCSS, Recharts, MSW.
- **Quy ước import**: alias `@` trỏ tới `src` (khai báo trong `vite.config.js` và `jsconfig.json`).
- **Tách logic/UI**: mỗi trang dùng custom hook (`useTopPageData`, `useMyRecordData`, `useColumnPageData`) xử lý fetch và chuẩn hóa dữ liệu; component chỉ tập trung render.
- **State dùng chung**: `AuthContext` quản lý trạng thái đăng nhập mock, lưu token vào `localStorage`.
- **Style**: TailwindCSS, ưu tiên font `Hiragino Kaku Gothic Pro` (fallback Hiragino Sans, Noto Sans JP, Inter, hệ thống).

## Mock API & Dữ liệu

MSW chặn request và trả dữ liệu từ `src/data/mockData.js`:

| Endpoint | Nội dung |
| --- | --- |
| `GET /api/top` | Tỉ lệ hoàn thành, biểu đồ, lịch sử bữa ăn |
| `GET /api/my-record` | Shortcut, biểu đồ, danh sách bài tập & nhật ký |
| `GET /api/columns` | Topic và danh sách bài viết |
| `POST /api/login` | Xác thực mock (`tanaka@example.com` / `password123`) |

> Cần thay dữ liệu → chỉnh `src/data/mockData.js`. Khi có backend thật, thay logic `fetch` trong các hook bằng client thực tế hoặc thư viện query.

## Chuẩn bị môi trường

- Node.js >= 18.0.0
- npm >= 8.0.0

```bash
npm install
```

## Lệnh

- `npm run dev` – chạy môi trường phát triển (MSW tự khởi động).
- `npm run build` – build production.
- `npm run preview` – xem thử bản build.

## Kiểm thử nhanh

1. `npm run dev`
2. Mở `http://localhost:5173`
3. Đăng nhập bằng `tanaka@example.com / password123` để xem Top/My Record.
4. Đăng xuất và kiểm tra `Header` vẫn hiển thị liên kết tới Column (trang công khai).

## Cấu trúc thư mục chính

```text
src/
  api/              # Cấu hình MSW
  assets/           # Ảnh tĩnh
  components/       # Thành phần giao diện
  context/          # AuthContext
  data/             # chartData + mockData
  hooks/            # Hook quản lý dữ liệu trang
  pages/            # TopPage, MyRecord, ColumnPage, Login
  index.css         # Tailwind + theme + font
  main.jsx          # Entry point
```

## Thiết kế & Tài nguyên

- Figma: [https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203](https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203)
- Font Hiragino: [https://www.screen.co.jp/ga_product/sento/downloads.html](https://www.screen.co.jp/ga_product/sento/downloads.html)

## Ghi chú

- Tailwind hỗ trợ hầu hết breakpoint; có thể tinh chỉnh thêm nếu cần chính xác tuyệt đối.
- Khi dùng backend thật, vô hiệu MSW (xóa `setupMocks` trong `main.jsx`) và cập nhật logic `login`/`fetch` tương ứng.


----------------------------------------------------
----------------------------------------------------
----------------------------------------------------
# English


This React application reproduces the HealthApp UI for the frontend assignment. The goal is to match the Figma design across three core pages (Top, My Record, Column), simulate API integration through mock data, and keep logic separated from presentation for maintainability.

## Key Features

- **Top Page**: shows daily achievement ring, weight/body-fat chart, quick hexagon shortcuts, and meal history.
- **My Record**: provides shortcuts to record sections, renders a body chart, lists exercises and diary entries.
- **Column Page**: public list of health articles; accessible without login as required by the spec.
- **Mock login**: form authenticates against a mock endpoint, persists the session in `localStorage`, and toggles header state.

## Architecture & Tech Stack

- **Stack**: React 18, Vite 5, React Router 6, TailwindCSS, Recharts, MSW.
- **Import convention**: alias `@` resolves to `src` (configured in `vite.config.js` and `jsconfig.json`).
- **Logic/UI separation**: each page consumes a custom hook (`useTopPageData`, `useMyRecordData`, `useColumnPageData`) that handles fetching and data shaping; components focus on presentation.
- **Shared state**: `AuthContext` manages mock authentication and stores the token in `localStorage`.
- **Styling**: TailwindCSS with preferred font `Hiragino Kaku Gothic Pro` (fallback Hiragino Sans, Noto Sans JP, Inter, system).

## Mock API & Data

MSW intercepts network requests and serves responses from `src/data/mockData.js`:

| Endpoint | Description |
| --- | --- |
| `GET /api/top` | Achievement info, chart data, meal history |
| `GET /api/my-record` | Record shortcuts, chart, exercises, diary entries |
| `GET /api/columns` | Topic cards and article list |
| `POST /api/login` | Mock authentication (`tanaka@example.com` / `password123`) |

> To update the dataset, edit `src/data/mockData.js`. When a real backend is ready, replace the fetch logic in hooks with the production client or data-fetching library.

## Environment Setup

- Node.js >= 18.0.0
- npm >= 8.0.0

```bash
npm install
```

## Useful Scripts

- `npm run dev` – start the dev server (MSW bootstraps automatically).
- `npm run build` – generate the production bundle.
- `npm run preview` – preview the production build locally.

## Quick Test Flow

1. `npm run dev`
2. Open `http://localhost:5173`
3. Sign in with `tanaka@example.com / password123` to unlock Top/My Record.
4. Log out and confirm the header still exposes the public Column link.

## Project Structure

```text
src/
  api/              # MSW setup
  assets/           # Static images
  components/       # Reusable UI components
  context/          # AuthContext
  data/             # chartData + mockData
  hooks/            # Page-level data hooks
  pages/            # TopPage, MyRecord, ColumnPage, Login
  index.css         # Tailwind + theme + font
  main.jsx          # Entry point
```

## Design & Resources

- Figma: [https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203](https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203)
- Hiragino font: [https://www.screen.co.jp/ga_product/sento/downloads.html](https://www.screen.co.jp/ga_product/sento/downloads.html)

## Notes

- Column Page intentionally remains public to satisfy the requirement “You can watch it without login”.
- Tailwind covers most responsive breakpoints; fine-tune if absolute pixel-perfect parity is needed.
- When integrating a real backend, disable MSW (remove the `setupMocks` import in `main.jsx`) and update the `login`/`fetch` logic accordingly.

---This React application reproduces the HealthApp UI for the frontend assignment. The goal is to match the Figma design across three core pages (Top, My Record, Column), simulate API integration through mock data, and keep logic separated from presentation for maintainability.

## Key Features

- **Top Page**: shows daily achievement ring, weight/body-fat chart, quick hexagon shortcuts, and meal history.
- **My Record**: provides shortcuts to record sections, renders a body chart, lists exercises and diary entries.
- **Column Page**: public list of health articles; accessible without login as required by the spec.
- **Mock login**: form authenticates against a mock endpoint, persists the session in `localStorage`, and toggles header state.

## Architecture & Tech Stack

- **Stack**: React 18, Vite 5, React Router 6, TailwindCSS, Recharts, MSW.
- **Import convention**: alias `@` resolves to `src` (configured in `vite.config.js` and `jsconfig.json`).
- **Logic/UI separation**: each page consumes a custom hook (`useTopPageData`, `useMyRecordData`, `useColumnPageData`) that handles fetching and data shaping; components focus on presentation.
- **Shared state**: `AuthContext` manages mock authentication and stores the token in `localStorage`.
- **Styling**: TailwindCSS with preferred font `Hiragino Kaku Gothic Pro` (fallback Hiragino Sans, Noto Sans JP, Inter, system).

## Mock API & Data

MSW intercepts network requests and serves responses from `src/data/mockData.js`:

| Endpoint | Description |
| --- | --- |
| `GET /api/top` | Achievement info, chart data, meal history |
| `GET /api/my-record` | Record shortcuts, chart, exercises, diary entries |
| `GET /api/columns` | Topic cards and article list |
| `POST /api/login` | Mock authentication (`tanaka@example.com` / `password123`) |

> To update the dataset, edit `src/data/mockData.js`. When a real backend is ready, replace the fetch logic in hooks with the production client or data-fetching library.

## Environment Setup

- Node.js >= 18.0.0
- npm >= 8.0.0

```bash
npm install
```

## Useful Scripts

- `npm run dev` – start the dev server (MSW bootstraps automatically).
- `npm run build` – generate the production bundle.
- `npm run preview` – preview the production build locally.

## Quick Test Flow

1. `npm run dev`
2. Open `http://localhost:5173`
3. Sign in with `tanaka@example.com / password123` to unlock Top/My Record.
4. Log out and confirm the header still exposes the public Column link.

## Project Structure

```text
src/
  api/              # MSW setup
  assets/           # Static images
  components/       # Reusable UI components
  context/          # AuthContext
  data/             # chartData + mockData
  hooks/            # Page-level data hooks
  pages/            # TopPage, MyRecord, ColumnPage, Login
  index.css         # Tailwind + theme + font
  main.jsx          # Entry point
```

## Design & Resources

- Figma: [https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203](https://www.figma.com/file/7qqT3dvv5OagaRlUFK01vB/HealthApp_1203)
- Hiragino font: [https://www.screen.co.jp/ga_product/sento/downloads.html](https://www.screen.co.jp/ga_product/sento/downloads.html)

## Notes

- Tailwind covers most responsive breakpoints; fine-tune if absolute pixel-perfect parity is needed.
- When integrating a real backend, disable MSW (remove the `setupMocks` import in `main.jsx`) and update the `login`/`fetch` logic accordingly.

---