const randomImages = [
    "./images/image.png",
    "./images/image2.png",
    "./images/image3.png",
    "./images/image4.png",
    "./images/image5.png",
    "./images/image6.png",
];

export function initRandomImage() {
    const img = document.getElementById("randomImg");
    const btn = document.getElementById("randomBtn");

    btn.onclick = () => {
        const i = Math.floor(Math.random() * randomImages.length);
        img.src = randomImages[i];
        img.classList.add("fixed-size"); // на всякий случай
    };
}
