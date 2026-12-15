const introSections = document.querySelectorAll(".hero, .night-intro");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            const indicator = entry.target.querySelector(".scroll-indicator");

            if (indicator) {
                indicator.classList.toggle(
                    "is-hidden",
                    !entry.isIntersecting
                );
            }
        });
    },
    {
        threshold: 0.25
    }
);

introSections.forEach(section => {
    observer.observe(section);
});
