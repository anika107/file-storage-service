import express from "express";
import router from "./routes/index.ts";
import { errorMiddleware } from "./middlewares/error.middleware.ts";

const port = process.env.PORT ?? "3000";
const app = express();
app.use(express.json({ limit: "10mb" }));
app.use((_req, res, next) => {
  console.log(`${_req.method} ${_req.path}`);
  res.setHeader("x-request-id", crypto.randomUUID());
  next();
});
app.use(router);
app.use(errorMiddleware);
app.listen(port, () => console.log(`File storage service listening on ${port}`));
export default app;
