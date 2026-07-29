import express from "express";
import { fileUpload } from "../utils/multer";
import { uploadFile } from "../Controllers/fileController";
import { downloadFile } from "../Controllers/downloadController";
const router = express.Router();

router.post("/upload", fileUpload.single("file"), uploadFile);
router.get('/files/:id/download',downloadFile)

export default router;
