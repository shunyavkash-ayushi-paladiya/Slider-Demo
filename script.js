alert("hii")

document.addEventListener("DOMContentLoaded", () => {
  const e = document.querySelector(".product-slider.splide");
  if (e) {
    const t = new Splide(".product-slider.splide", {
      type: "slide",
      perPage: 6,
      perMove: 1,
      rewind: !0,
      autoplay: !0,
      autoHeight: !0,
      gap: 24,
      arrows: !0,
      pagination: !1,
      speed: 0,
      drag: !1,
      breakpoints: { 1024: { perPage: 2 }, 640: { perPage: 1 } },
    });
    (t.on("mounted move", () => {
      const n = e.querySelector(".splide__track");
      n && (n.style.height = n.offsetHeight + "px");
    }),
      t.mount());
  }
});
