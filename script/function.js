import { body, button } from "./config.js";

// Buat fungsi untuk menghasilkan angka 255 secara random
const randomValue = () => Math.floor(Math.random() * 255);

// Fungsi untuk ganti warna
const changeColor = () => {
    const r = randomValue();
    const g = randomValue();
    const b = randomValue();

    body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    button.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    button.style.color = '#ffffff';
}

export {changeColor, randomValue};