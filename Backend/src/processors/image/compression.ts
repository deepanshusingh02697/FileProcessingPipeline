import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

export const compressImage = async (
  inputPath: string,
  filename: string
) => {
  const compressedDir = path.join(
          process.cwd(),
          "src",
          "store",
          "processed",
          "compressed",
        )

  if (!fs.existsSync(compressedDir)) {
    fs.mkdirSync(compressedDir, { recursive: true });
  }

  const outputPath = path.join(
    compressedDir,
    `${filename}.webp`
  );

  await sharp(inputPath)
    .webp({
      quality: 70,
    })
    .toFile(outputPath);

  return outputPath;
};