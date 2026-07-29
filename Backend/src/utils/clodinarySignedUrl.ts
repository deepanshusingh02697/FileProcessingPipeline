import cloudinary from "./cloudinaryConfig";

export const generateSignedUrl = (publicId: string) => {
  console.log(cloudinary.config());
  return cloudinary.url(publicId, {
    secure: true,
    sign_url: true,
    type: "authenticated",
  });
};
