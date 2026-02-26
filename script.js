function toggleDark() {
  document.documentElement.classList.toggle('dark');
}

function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("hidden");
}

function submitForm(event) {
  event.preventDefault();
  alert("Pesan berhasil dikirim! 😊");
}

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      sec.classList.remove("opacity-0", "translate-y-10");
    }
  });
});