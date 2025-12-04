// --- Scroll suave en todos los enlaces del menú ---
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    destino.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// --- Efecto al hacer scroll: cambiar el fondo del header ---
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("header-scroll");
  } else {
    header.classList.remove("header-scroll");
  }
});

// --- Animación de aparición para tarjetas de reseñas ---
const cards = document.querySelectorAll(".reseña--card");

const observer = new IntersectionObserver((entradas) => {
  entradas.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

// --- Validación suave del formulario ---
const formulario = document.querySelector("form");

formulario.addEventListener("submit", (e) => {
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("email").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (nombre === "" || correo === "" || mensaje === "") {
    e.preventDefault();
    alert("Por favor, completá todos los campos.");
  }
});
