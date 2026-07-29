import { prisma } from "../../../lib/prisma";
import { createProcessingLog } from "../../services/logService";
import path from "node:path";

import { generateThumbnail } from "./thumbnail";
import { compressImage } from "./compression";
import { extractMetadata } from "./metadata";
import { uploadOnCloudinary } from "../../utils/cloudinary";

interface ImageJobData {
  fileId: string;
  jobId: string;
  filePath: string;
  mimeType: string;
}

export const imageProcessor = async (data: ImageJobData) => {
  try {
    console.log("Processing image:", data.filePath);

    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        status: "PROCESSING",
        progress: 20,
      },
    });

    const filename = path.parse(data.filePath).name;

    // Thumbnail
    await createProcessingLog(
      data.jobId,
      "THUMBNAIL",
      "Thumbnail generation started",
    );

    const thumbnailPath = await generateThumbnail(data.filePath, filename);

    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        progress: 40,
      },
    });
    console.log("thumbnail Path:", thumbnailPath);

    // throw new Error("Testing Dead Letter Queue");

    // Compression
    await createProcessingLog(
      data.jobId,
      "COMPRESSION",
      "Image compression started",
    );

    const compressedPath = await compressImage(data.filePath, filename);

    console.log("Compressed Path:", compressedPath);

    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        progress: 60,
      },
    });

    const cloudinaryFile = await uploadOnCloudinary(compressedPath);

    // Metadata
    await createProcessingLog(data.jobId, "METADATA", "Extracting metadata");
    const metadata = await extractMetadata(data.filePath);
    console.log("metadata : ", metadata);

    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        progress: 90,
      },
    });

    const updatefile = await prisma.file.update({
      where: {
        id: data.fileId,
      },
      data: {
        status: "COMPLETED",
        processedPath: compressedPath,
        thumbnailPath: thumbnailPath,

        cloudinaryUrl: cloudinaryFile.secure_url,
        cloudinaryPublicId: cloudinaryFile.public_id,

        metadata: {
          width: metadata.width,
          height: metadata.height,
          format: metadata.format,
          channels: metadata.channels,
          hasAlpha: metadata.hasAlpha,
          density: metadata.density,
          orientation: metadata.orientation,
        },
      },
    });

    console.log("updatedFile ====> ", updatefile);

    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        status: "COMPLETED",
        progress: 100,
      },
    });

    await createProcessingLog(
      data.jobId,
      "COMPLETED",
      "Image processing completed successfully",
    );

    console.log("Image processing completed");
  } catch (error: any) {
    await prisma.processingJob.update({
      where: {
        id: data.jobId,
      },
      data: {
        error: error.message,
      },
    });

    throw error;
  }
};
