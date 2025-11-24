const galleryImages = [
    "./images/image.png",
    "./images/image2.png",
    "./images/image3.png",
    "./images/image4.png",
    "./images/image5.png",
    "./images/image6.png",
];

let index = 0;
let interval = null;

function update(img, counter, prevBtn, nextBtn) {
    img.src = galleryImages[index];
    counter.textContent = `${index + 1} / ${galleryImages.length}`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === galleryImages.length - 1;
}

export function initGallery() {
    const img = document.getElementById("galleryImg");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const autoBtn = document.getElementById("autoBtn");
    const counter = document.getElementById("counter");

    update(img, counter, prevBtn, nextBtn);

    prevBtn.onclick = () => {
        if (index > 0) index--;
        update(img, counter, prevBtn, nextBtn);
    };

    nextBtn.onclick = () => {
        if (index < galleryImages.length - 1) index++;
        update(img, counter, prevBtn, nextBtn);
    };

    autoBtn.onclick = () => {
        if (interval) {
            clearInterval(interval);
            interval = null;
            autoBtn.textContent = "Слайд-шоу";
            return;
        }

        interval = setInterval(() => {
            index = (index + 1) % galleryImages.length;
            update(img, counter, prevBtn, nextBtn);
        }, 1500);

        autoBtn.textContent = "Стоп";
    };
}
