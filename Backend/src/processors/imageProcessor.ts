import { prisma } from "../../lib/prisma";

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
