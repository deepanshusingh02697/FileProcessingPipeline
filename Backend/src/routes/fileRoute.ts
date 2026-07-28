import express from "express";
import { fileUpload } from "../utils/multer";
import { uploadFile } from "../Controllers/fileController";
const router = express.Router();

router.post("/upload", fileUpload.single("file"), uploadFile);

export default router;
