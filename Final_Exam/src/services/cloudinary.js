export const uploadImage = async (file) => {
  const data = new FormData();

  data.append("file", file);
  data.append("upload_preset", "Product_management");
  data.append("cloud_name", "dtekdbfac");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dtekdbfac/image/upload",
    {
      method: "POST",
      body: data
    }
  );

  const result = await res.json();
  return result.secure_url;
};