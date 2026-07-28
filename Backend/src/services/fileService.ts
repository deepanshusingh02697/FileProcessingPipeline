import { prisma } from "../../lib/prisma";
import { fileQueue } from "../queues/fileQueue";

export const createFile = async (file: Express.Multer.File) => {
    console.log("file services");
    
  // 1. Save uploaded file information
  const uploadedFile = await prisma.file.create({
    data: {
      filename: file.filename,
      mimeType: file.mimetype,
      size: file.size,
      originalPath: file.path,
      status: "PENDING",
    },
  });

  // Create processing job
  const processingJob = await prisma.processingJob.create({
    data: {
      fileId: uploadedFile.id,
      status: "QUEUED",
      progress: 0,
      attempts: 0,
    },
  });

  // Add job to BullMQ
  await fileQueue.add("process-file", {
    fileId: uploadedFile.id,
    jobId: processingJob.id,
    filePath: uploadedFile.originalPath,
    mimeType: uploadedFile.mimeType,
  });

  // Return file details
  return uploadedFile;
};
