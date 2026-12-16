// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Project filter
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("#project-grid [data-type]");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(b => {
            const isActive = b === button;
            b.classList.toggle("active", isActive);
            b.setAttribute("aria-pressed", isActive);
        });

        projectCards.forEach(card => {
            card.hidden = filter !== "all" && card.dataset.type !== filter;
        });
    });
});