import { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { generateSignedUrl } from "../utils/clodinarySignedUrl";

export const downloadFile = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  console.log("Param ID:", req.params.id);
  console.log(req.originalUrl);
  console.log(req.params);
  const file = await prisma.file.findUnique({
    where: {
      id: req.params.id,
    },
  });
  console.log(file);
  if (!file) {
    return res.status(404).json({
      message: "File not found",
    });
  }

  const signedUrl = generateSignedUrl(file.cloudinaryPublicId!);
  return res.json({
    // downloadUrl: file.cloudinaryUrl,
    downloadUrl:signedUrl
  });
};
