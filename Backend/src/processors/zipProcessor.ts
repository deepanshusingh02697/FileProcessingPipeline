import { prisma } from "../../lib/prisma";


export const zipProcessor = async (
 data:{
  fileId:string;
  jobId:string;
  filePath:string;
 }
)=>{


 console.log(
   "Processing ZIP:",
   data.filePath
 );


 await prisma.processingJob.update({
   where:{
    id:data.jobId
   },
   data:{
    status:"PROCESSING",
    progress:20
   }
 });


 /*
    Later:

    - extract files
    - scan contents
    - calculate size
 */


 await prisma.processingJob.update({
   where:{
    id:data.jobId
   },
   data:{
    status:"COMPLETED",
    progress:100
   }
 });


 await prisma.file.update({
   where:{
    id:data.fileId
   },
   data:{
    status:"COMPLETED"
   }
 });


 console.log("ZIP processing completed");

};