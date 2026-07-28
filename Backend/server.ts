import "dotenv/config";
import express from "express";
import uploadRoute from "./src/routes/fileRoute.js";

const app = express();

const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use("/api/auth", uploadRoute);

app.listen(PORT, () => {
  console.log(`server is listening at localhost:${PORT}`);
});
