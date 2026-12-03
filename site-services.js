(() => {
  const carousels = document.querySelectorAll(".service-carousel");

  for (const carousel of carousels) {
    const track = carousel.querySelector(".service-track");
    const previousButton = carousel.querySelector(".carousel-arrow--previous");
    const nextButton = carousel.querySelector(".carousel-arrow--next");

    if (!track || !previousButton || !nextButton) {
      continue;
    }

    function updateButtons() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      previousButton.hidden = maxScroll <= 1 || track.scrollLeft <= 8;
      nextButton.hidden = maxScroll <= 1 || track.scrollLeft >= maxScroll - 8;
    }

    previousButton.addEventListener("click", () => {
      track.scrollBy({ left: -track.clientWidth * .8, behavior: "smooth" });
    });

    nextButton.addEventListener("click", () => {
      track.scrollBy({ left: track.clientWidth * .8, behavior: "smooth" });
    });

    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
  }
})();
