import { prisma } from "../../lib/prisma";

export const createProcessingLog = async (
  jobId: string,
  step: string,
  message: string,
) => {
  console.log("<======= processingLog image =====>");
  
  return prisma.processingLog.create({
    data: {
      jobId,
      step,
      message,
    },
  });
};
