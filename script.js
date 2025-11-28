// Ambil element body dan button
const body = document.body;
const button = document.getElementById('btnChange');

// Buat object untuk menampung warna
const color = {
    r: Math.floor(Math.random() * 255),
    g: Math.floor(Math.random() * 255),
    b: Math.floor(Math.random() * 255)
};

// Buat fungsi untuk ubah warna
const changeColor = () => {
    let backgroundColor = `rgb(${color.r}, ${color.g}, ${color.b})`;
    body.style.backgroundColor = backgroundColor;
}

button.addEventListener('click', (e) => {
    e.preventDefault();
    changeColor();
});