import { button } from "./config.js";
import { changeColor } from "./function.js";

const init = () => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        changeColor();
    });
}

init();