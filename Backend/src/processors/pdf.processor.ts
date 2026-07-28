import { prisma } from "../../lib/prisma";


export const pdfProcessor = async (
 data:{
  fileId:string;
  jobId:string;
  filePath:string;
 }
)=>{

 console.log(
   "Processing PDF:",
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

    - extract text
    - generate preview
    - extract metadata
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


 console.log("PDF processing completed");

};