document.addEventListener("DOMContentLoaded", () => {
  const images = Array.from(document.querySelectorAll(".image"));
  const fullImageContainer = document.querySelector(".full-image-container");
  const fullImage = document.querySelector(".full-image");
  let currentIndex = 0;

  const show = (index) => {
    currentIndex = index;
    fullImage.src = images[currentIndex].src;
    fullImageContainer.style.display = "block";
  };

  const hide = () => (fullImageContainer.style.display = "none");
  const change = (step) => {
    currentIndex = (currentIndex + step + images.length) % images.length;
    fullImage.src = images[currentIndex].src;
  };

  images.forEach((img, index) =>
    img.addEventListener("click", () => show(index))
  );
  fullImageContainer.addEventListener("click", hide);

  document.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "ArrowRight":
        change(1);
        break;
      case "ArrowLeft":
        change(-1);
        break;
      case "Escape":
        hide();
        break;
    }
  });
});
