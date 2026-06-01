const mainImage = document.getElementById("mainImage");

const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach((img) => {
  img.addEventListener("click", () => {
    mainImage.src = img.src;
  });
});