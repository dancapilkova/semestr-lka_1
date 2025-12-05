
document.addEventListener('DOMContentLoaded', function () {
    window.addEventListener("scroll", () => {
        const hero = document.querySelector(".hero");
        if (hero) {
            const scrollPos = window.scrollY;
            hero.style.backgroundPositionY = `${scrollPos * 0.4}px`;
        }
    });
    const burger = document.getElementById("hamburger");
    const nav = document.querySelector(".container-nav");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            // Třída 'open' vysouvá menu zleva (CSS pravidlo)
            nav.classList.toggle("open");
            burger.classList.toggle("active");
        });
    }

    if (nav) {
        const navLinks = document.querySelectorAll('.container-nav a');

        navLinks.forEach(link => {
            if (!link.classList.contains('dropdown-toggle')) {
                link.addEventListener('click', () => {
                    if (nav.classList.contains('open')) {
                        // Malý timeout pro plynulou animaci zavření
                        setTimeout(() => {
                            nav.classList.remove('open');
                            if (burger) {
                                burger.classList.remove('active');
                            }
                        }, 150);
                    }
                });
            }
        });
    }
    const gallery = document.querySelector('.gallery-grid');
    const modal = document.getElementById('lightbox-modal');
    const modalImage = document.getElementById('lightbox-image');
    const closeBtn = document.querySelector('.close-btn');

    if (gallery) {
        gallery.addEventListener('click', function (e) {
            const item = e.target.closest('.gallery-item');

            if (item) {
                e.preventDefault();

                const imgElement = item.querySelector('img');

                if (imgElement) {
                    modalImage.src = imgElement.src;
                    modal.style.display = 'block';
                } else {
                    const placeholderElement = item.querySelector('.gallery-image-placeholder');
                    if (placeholderElement) {
                        alert('Fotografie pro tento projekt bude brzy přidána!');
                    }
                }
            }
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            modal.style.display = 'none';
        });
    }

    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });

    const dropdownToggle = document.querySelector('.dropdown-toggle');

    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', function (e) {
            e.preventDefault();
            const dropdown = this.closest('.dropdown');
            const content = dropdown.querySelector('.dropdown-content');

            document.querySelectorAll('.dropdown-content').forEach(dc => {
                if (dc !== content) {
                    dc.classList.remove('active');
                }
            });

            content.classList.toggle('active');
        });
    }
});
