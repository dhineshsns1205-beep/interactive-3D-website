const generateBtn = document.getElementById("generate");
const image = document.getElementById("image");
const loader = document.querySelector(".loader");
const download = document.getElementById("download");

generateBtn.onclick = () => {

loader.classList.remove("hidden");

image.style.display = "none";

setTimeout(() => {

loader.classList.add("hidden");

image.style.display = "block";

image.src =
"https://picsum.photos/512?random=" + Date.now();

},2000);

};

download.onclick = () => {

const a = document.createElement("a");

a.href = image.src;

a.download = "generated-image.jpg";

a.click();

};