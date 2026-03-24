export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(
      "https://api.imgbb.com/1/upload?key=6de629ba8eb3c75957a363a4d04f78e2",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();

    console.log("UPLOAD RESPONSE:", data);

    if (data.success) {
      return data.data.url;
    } else {
      throw new Error("Upload failed");
    }
  } catch (err) {
    console.error("Upload Error:", err);
    throw err;
  }
};