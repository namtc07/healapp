import { setupWorker, rest } from "msw";
import { mockTopData, mockMyRecord, mockColumns, mockAuth } from "@/data/mockData";
export const handlers = [
  rest.get("/api/top", (req, res, ctx) => res(ctx.status(200), ctx.json(mockTopData))),
  rest.get("/api/my-record", (req, res, ctx) => res(ctx.status(200), ctx.json(mockMyRecord))),
  rest.get("/api/columns", (req, res, ctx) => res(ctx.status(200), ctx.json(mockColumns))),
  rest.post("/api/login", async (req, res, ctx) => {
    let body = null;
    try {
      body = await req.json();
    } catch (error) {
      body = null;
    }
    const { email, password } = body ?? {};

    if (email === mockAuth.credentials.email && password === mockAuth.credentials.password) {
      const { user, token } = mockAuth;
      return res(
        ctx.delay(400),
        ctx.status(200),
        ctx.json({
          token,
          user,
        })
      );
    }

    return res(
      ctx.delay(400),
      ctx.status(401),
      ctx.json({ message: "メールアドレスまたはパスワードが正しくありません。" })
    );
  }),
];
export function setupMocks() {
  const worker = setupWorker(...handlers);
  worker.start();
}
