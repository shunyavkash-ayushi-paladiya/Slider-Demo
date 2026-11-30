document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".product-slider.splide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (!slider || !prevBtn || !nextBtn || typeof Splide === "undefined") {
    console.error("Slider, buttons, or Splide library not found.");
    return;
  }

  const splide = new Splide(slider, {
    type: "slide",
    gap: "24px",
    arrows: false,
    perPage: 6,
    perMove: 1,
    pagination: false,  
  });

  function updateArrows() {
    const atStart = splide.index === 0;
    const atEnd = splide.index >= splide.Components.Controller.getEnd();

    prevBtn.classList.toggle("is-disabled", atStart);
    nextBtn.classList.toggle("is-disabled", atEnd);

    prevBtn.setAttribute("aria-disabled", String(atStart));
    nextBtn.setAttribute("aria-disabled", String(atEnd));
  }

  prevBtn.addEventListener("click", () => {
    if (splide.index > 0) splide.go("-1");
  });

  nextBtn.addEventListener("click", () => {
    if (splide.index < splide.Components.Controller.getEnd()) {
      splide.go("+1");
    }
  });

  splide.on("mounted move", updateArrows);

  splide.mount();
});