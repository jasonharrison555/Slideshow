const track = document.querySelector(".bateman-track");
const slides = document.querySelectorAll(".bateman-slide");
const nextBtn = document.querySelector(".bateman-next");
const prevBtn = document.querySelector(".bateman-prev");
const dots = document.querySelectorAll(".bateman-dot");

let currentSlide = 0;

function updateSlider() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentSlide].classList.add("active");
}

nextBtn.addEventListener("click", function () {
  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  updateSlider();
});

prevBtn.addEventListener("click", function () {
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  updateSlider();
});

dots.forEach(function (dot, index) {
  dot.addEventListener("click", function () {
    currentSlide = index;
    updateSlider();
  });
});

/* for each item in dots {

    call your function(
        currentItem,
        currentIndex
    );

}*/