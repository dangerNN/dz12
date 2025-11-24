export function initFilter() {
    const input = document.getElementById("filterInput");
    const cards = document.querySelectorAll(".card");

    input.addEventListener("input", () => {
        const text = input.value.toLowerCase();

        cards.forEach(card => {
            const name = card.textContent.toLowerCase();
            card.style.display = name.includes(text) ? "block" : "none";
        });
    });
}
