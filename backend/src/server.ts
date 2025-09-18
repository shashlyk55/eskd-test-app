import express, { Application } from "express";
import router from "./routes/message.route";
import { connectDb } from "./db/db";

const app: Application = express();
const PORT = 3000;
const HOST = "localhost";

app.use(express.json());

app.use("/api/messages", router);

app.listen(PORT, HOST, async () => {
  await connectDb();
  console.log(`server started on ${HOST}:${PORT}`);
});
