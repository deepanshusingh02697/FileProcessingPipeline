import { prisma } from "../../lib/prisma";
import { createProcessingLog } from "../services/logService";

interface ImageJobData {
  fileId: string;
  jobId: string;
  filePath: string;
  mimeType: string;
}

export const imageProcessor = async (data: ImageJobData) => {
  console.log("Processing image:", data.filePath);

  // update job status
  await prisma.processingJob.update({
    where: {
      id: data.jobId,
    },
    data: {
      status: "PROCESSING",
      progress: 20,
    },
  });

  /*
     Later add:
     - generate thumbnail
     - compress image
     - extract metadata
     - upload processed file
  */

  await prisma.processingJob.update({
    where: {
      id: data.jobId,
    },
    data: {
      status: "COMPLETED",
      progress: 100,
    },
  });



  console.log("Before creating log");
  await createProcessingLog(
    data.jobId,
    "THUMBNAIL",
    "Thumbnail generation started"
  );


  // Later:
  // sharp thumbnail generation here


  await createProcessingLog(
    data.jobId,
    "COMPRESSION",
    "Image compression started"
  );


  // Later:
  // image compression here


  await createProcessingLog(
    data.jobId,
    "COMPLETED",
    "Image processing completed successfully"
  );
  console.log("After creating log");




  await prisma.processingJob.update({
    where: {
      id: data.jobId,
    },
    data: {
      status: "COMPLETED",
      progress: 100,
    },
  });


  await prisma.file.update({
    where: {
      id: data.fileId,
    },
    data: {
      status: "COMPLETED",
    },
  });

  console.log("Image processing completed");
};
