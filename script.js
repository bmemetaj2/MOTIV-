const input = document.getElementById("customText");
const preview = document.getElementById("previewText");

input.addEventListener("input", () => {
  preview.textContent = input.value || "Your Text Here";
});
