let currentIndex = 0;

function showSlide(index) {
  const slider = document.getElementById("slider");
  const slides = document.querySelectorAll(".slide");
  const total = slides.length;

  if (!slider || slides.length === 0) return;

  currentIndex = (index + total) % total;
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;

  adjustSliderHeight();
}

function adjustSliderHeight() {
  const container = document.getElementById("slider-container");
  const slides = document.querySelectorAll(".slide");

  if (!container || slides.length === 0) return;

  const currentSlide = slides[currentIndex];
  const image = currentSlide.querySelector("img");

  if (image && image.complete) {
    container.style.height = image.offsetHeight + "px";
  } else if (image) {
    image.onload = () => {
      container.style.height = image.offsetHeight + "px";
    };
  }
}

window.addEventListener("load", () => {
  showSlide(currentIndex);
});

window.addEventListener("resize", adjustSliderHeight);

// Défilement automatique (optionnel)
// setInterval(() => {
//   showSlide(currentIndex + 1);
// }, 4000);


function toggleMenu() {
  const menu = document.getElementById("nav-menu");
  if (menu) {
    menu.classList.toggle("active");
  }
}

const projectSlider = document.getElementById("slider");
const projectList = document.querySelector("#realisation > ul");

if (projectSlider && projectList) {
  const slideIndex = projectSlider.children.length;
  projectSlider.insertAdjacentHTML("beforeend", `
    <div class="slide">
      <img src="photo/neuilly-plaisance.webp" alt="Façade des logements à Neuilly-Plaisance, photo Image Contemporaine">
      <p class="city-name">Neuilly-Plaisance</p>
    </div>
  `);
  projectList.insertAdjacentHTML("beforeend", `
    <li>
      <a href="#chantier"><h3>Neuilly-Plaisance</h3></a>
      <h4>Construction de 38 logements – 5 rue Raspail, 93360 Neuilly-Plaisance</h4>
      <p>Installation électrique par ODELEC</p>
    </li>
  `);
  projectList.lastElementChild.querySelector("a").addEventListener("click", () => showSlide(slideIndex));
}
