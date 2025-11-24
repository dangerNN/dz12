export function initThemeSwitcher() {
    const btn = document.getElementById("themeBtn");

    btn.onclick = () => {
        document.body.classList.toggle("dark");
    };
}
