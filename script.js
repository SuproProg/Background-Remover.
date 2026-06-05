const imageInput = document.getElementById("imageInput");
const fileNameDisplay = document.getElementById("fileName");
const dropZone = document.getElementById("dropZone");
const loaderWrapper = document.getElementById("loaderWrapper");
const status = document.getElementById("status");
const outputDiv = document.getElementById("outputImage");
const outputContainer = document.getElementById("outputContainer");

function resetAll() {
  imageInput.value = "";
  fileNameDisplay.innerHTML = `Drag & drop your matrix here or <span class="browse-text">browse</span>`;
  fileNameDisplay.style.color = "var(--text-muted)";
  status.innerText = "";
  status.className = "";
  outputDiv.innerHTML = "";
  outputContainer.classList.add("hidden");
  loaderWrapper.style.display = "none";
  console.log("System Matrix Reset Completed.");
}

imageInput.addEventListener("change", function () {
  if (this.files[0]) handleFile(this.files[0]);
});

["dragenter", "dragover"].forEach((name) => {
  dropZone.addEventListener(name, (e) => {
    e.preventDefault();
    dropZone.classList.add("active");
  });
});

["dragleave", "drop"].forEach((name) => {
  dropZone.addEventListener(name, (e) => {
    e.preventDefault();
    dropZone.classList.remove("active");
  });
});

dropZone.addEventListener("drop", (e) => {
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    imageInput.files = files;
    handleFile(files[0]);
  }
});

function handleFile(file) {
  if (file.type.startsWith("image/")) {
    fileNameDisplay.innerText = "⚡ Ready: " + file.name;
    fileNameDisplay.style.color = "var(--neon-blue)";
    status.innerText = "";
  } else {
    alert("Invalid format! Please upload an image matrix.");
    resetAll();
  }
}

async function removeBackground() {
  const imageFile = imageInput.files[0];
  if (!imageFile) {
    status.innerText = "⚠ Please insert a media file first.";
    status.className = "text-error";
    return;
  }

  const apiKey = "QKSTHuN7yTKmtzKmHXrmbaDf";

  loaderWrapper.style.display = "block";
  status.innerText = "";
  outputContainer.classList.add("hidden");
  outputDiv.innerHTML = "";

  const formData = new FormData();
  formData.append("image_file", imageFile);
  formData.append("size", "auto");

  try {
    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: { "X-Api-Key": apiKey },
      body: formData,
    });

    if (response.ok) {
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      loaderWrapper.style.display = "none";
      status.innerText = "SUCCESSFULLY BACKGROUND ERASED";
      status.className = "text-success";

      outputContainer.classList.remove("hidden");
      outputDiv.innerHTML = `
                <img src="${url}" alt="Result">
                <div class="download-box">
                    <a href="${url}" download="neon_bg_removed_${imageFile.name}">
                        <button class="btn-neon-primary">Download Render</button>
                    </a>
                </div>
            `;
    } else {
      throw new Error("API Limit or Core Error");
    }
  } catch (e) {
    loaderWrapper.style.display = "none";
    status.innerText = "CRITICAL ERROR: Failed to isolate layer.";
    status.className = "text-error";
  }
}
