import sharp from "sharp";

export const extractMetadata = async (path: string) => {
  return sharp(path).metadata();
};