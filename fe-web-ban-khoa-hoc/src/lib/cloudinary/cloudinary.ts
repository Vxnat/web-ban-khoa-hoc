import "dotenv/config";
import axios from "axios";
import { showError } from "@/utils/Notification";

export const uploadToCloudinary = async (file: File) => {
  const data = new FormData();
  const fileType = file.type;

  const folder = `khoa_hoc_vxnat/uploads/${
    fileType.startsWith("image/") ? "images" : "videos"
  }`; // folder bằng image hoac video

  data.append("file", file);
  data.append(
    "upload_preset",
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? ""
  );
  data.append("folder", folder);

  // Xác định resourceType dựa vào MIME type
  let resourceType: "image" | "video" | "raw" = "raw";

  if (fileType.startsWith("image/")) {
    resourceType = "image";
  } else if (fileType.startsWith("video/")) {
    resourceType = "video";
  } else {
    resourceType = "raw"; // fallback cho PDF, zip,...
  }

  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
      data
    );

    const secureUrl = response.data.secure_url;

    // Nếu là video, trả thêm duration
    if (resourceType === "video") {
      const duration = response.data.duration;
      return { url: secureUrl, duration: parseInt(duration) };
    }

    return { url: secureUrl };
  } catch (error: any) {
    showError({
      title: "Lỗi",
      message: error.response?.data?.error?.message || error.message,
    });
    return null;
  }
};
