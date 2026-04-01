import { images } from "./images";
const container = document.getElementById('container');
// Dynamically create img elements
images.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Memory Card';
    img.classList.add('card'); // optional: for CSS styling
    container.appendChild(img);
});
images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    document.body.appendChild(img);
});
//# sourceMappingURL=main.js.map