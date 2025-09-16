import express from "express";
import authRoute from "./routes/auth.routes";
import userRoute from "./routes/user.routes";
import { PORT } from "./utils/config";

const app = express();

app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);

app.listen(PORT, () => {
  console.log(`EM app listening on ${PORT}`);
});

export default app;
