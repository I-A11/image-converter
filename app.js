const FORMAT_EXTENSION_MAP = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

let currentDownloadUrl = null;

function getBaseName(fileName) {
  const lastDotIndex = fileName.lastIndexOf(".");
  if (lastDotIndex <= 0) {
    return fileName;
  }

  return fileName.slice(0, lastDotIndex);
}

function resetDownloadLink() {
  const link = document.getElementById("download");
  if (currentDownloadUrl) {
    URL.revokeObjectURL(currentDownloadUrl);
    currentDownloadUrl = null;
  }

  link.removeAttribute("href");
  link.removeAttribute("download");
  link.style.display = "none";
}

function setConvertingState(isConverting) {
  const button = document.querySelector("button");
  if (!button) {
    return;
  }

  button.disabled = isConverting;
  button.textContent = isConverting ? "Converting..." : "Convert";
}

function convertImage() {
  const fileInput = document.getElementById("upload");
  const formatSelect = document.getElementById("format");
  const format = formatSelect.value;
  const selectedFile = fileInput.files?.[0];

  resetDownloadLink();

  if (!selectedFile) {
    alert("Please select an image.");
    return;
  }

  if (!selectedFile.type.startsWith("image/")) {
    alert("Selected file is not a valid image.");
    return;
  }

  const extension = FORMAT_EXTENSION_MAP[format];
  if (!extension) {
    alert("Unsupported output format selected.");
    return;
  }

  const image = new Image();
  const sourceUrl = URL.createObjectURL(selectedFile);
  setConvertingState(true);

  image.onload = () => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
      URL.revokeObjectURL(sourceUrl);
      setConvertingState(false);
      alert("Failed to initialize image conversion.");
      return;
    }

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    context.drawImage(image, 0, 0);

    canvas.toBlob(
      (blob) => {
        URL.revokeObjectURL(sourceUrl);
        setConvertingState(false);

        if (!blob) {
          alert("Conversion failed. Please try another image.");
          return;
        }

        const link = document.getElementById("download");
        currentDownloadUrl = URL.createObjectURL(blob);

        link.href = currentDownloadUrl;
        link.download = `${getBaseName(selectedFile.name)}.${extension}`;
        link.textContent = "Download Converted Image";
        link.style.display = "inline-block";
      },
      format,
      0.92,
    );
  };

  image.onerror = () => {
    URL.revokeObjectURL(sourceUrl);
    setConvertingState(false);
    alert("Unable to read this image file.");
  };

  image.src = sourceUrl;
}
