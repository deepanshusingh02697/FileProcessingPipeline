import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

export const generateThumbnail = async (
  inputPath: string,
  filename: string,
) => {
  try {
    let thumbnailDir: string;

    try {
      thumbnailDir = path.join(
        process.cwd(),
        "src",
        "store",
        "processed",
        "thumbnails",
      );

      if (!fs.existsSync(thumbnailDir)) {
        fs.mkdirSync(thumbnailDir, { recursive: true });
      }
    } catch (error) {
      console.error("Thumbnail directory creation failed:", error);
      throw new Error("Failed to create thumbnail directory");
    }

    let outputPath: string;

    try {
      outputPath = path.join(thumbnailDir, `${filename}-thumbnail.webp`);
    } catch (error) {
      console.error("Output path generation failed:", error);
      throw new Error("Failed to generate thumbnail path");
    }

    try {
      await sharp(inputPath)
        .resize({
          width: 300,
          height: 300,
          fit: "inside",
        })
        .webp({
          quality: 80,
        })
        .toFile(outputPath);
    } catch (error) {
      console.error("Sharp thumbnail processing failed:", error);
      throw new Error("Thumbnail generation failed");
    }

    return outputPath;
  } catch (error) {
    console.error(`Thumbnail generation failed for ${filename}:`, error);

    throw error;
  }
};
