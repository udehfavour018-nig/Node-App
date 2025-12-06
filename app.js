const uploadBtn = document.getElementById("uploadBtn");
const postText = document.getElementById("postText");
const postMedia = document.getElementById("postMedia");

uploadBtn.addEventListener("click", async () => {
  const text = postText.value.trim();
  const files = postMedia.files;

  if (!text && files.length === 0) {
    alert("Write something or upload media.");
    return;
  }

  const formData = new FormData();
  formData.append("text", text);
  for (let i = 0; i < files.length; i++) {
    formData.append("mediaFiles", files[i]);
  }

  try {
    const res = await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    if (!data.files || data.files.length === 0) {
      alert("Upload failed!");
      return;
    }

    let posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.unshift({
      text,
      media: data.files,
      likes: 0,
      comments: []
    });
    localStorage.setItem("posts", JSON.stringify(posts));

    window.location.href = "index.html";

  } catch (err) {
    console.error(err);
    alert("Error uploading files.");
  }
});