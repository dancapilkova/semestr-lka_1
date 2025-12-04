window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero");
    const scrollPos = window.scrollY;

    hero.style.backgroundPositionY = `${scrollPos * 0.4}px`;
});
const dropdown = document.querySelector('.dropdown > a');

dropdown.addEventListener('click', function(e) {
    e.preventDefault();
    this.parentElement.classList.toggle('active');
});
document.addEventListener('DOMContentLoaded', function() {
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const dropdownContent = document.querySelector('.dropdown-content');

    if (dropdownToggle && dropdownContent) {
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            // Najde nejbližší rodičovský element s třídou .dropdown
            const dropdown = this.closest('.dropdown');
            const content = dropdown.querySelector('.dropdown-content');

            // Přepíná viditelnost (pro lepší přístupnost)
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                content.style.display = 'block';
            }
        });
    }
});
const burger = document.getElementById("hamburger");
const nav = document.querySelector(".container-nav");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("open");
});