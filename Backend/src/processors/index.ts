import { imageProcessor } from "./imageProcessor";
import { pdfProcessor } from "./pdf.processor";
import { zipProcessor } from "./zipProcessor";

export const processFile = async (data: any) => {
  if (data.mimeType.startsWith("image/")) {
    return imageProcessor(data);
  }

  if (data.mimeType === "application/pdf") {
    return pdfProcessor(data);
  }

  if (
    data.mimeType === "application/zip" ||
    data.mimeType === "application/x-zip-compressed"
  ) {
    return zipProcessor(data);
  }

  throw new Error("Unsupported file type");
};
