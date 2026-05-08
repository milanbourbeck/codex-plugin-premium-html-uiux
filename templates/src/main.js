import Alpine from "alpinejs";
import "./input.css";
import { initAnimations } from "./animations.js";
import { initUi } from "./ui.js";

window.Alpine = Alpine;
Alpine.start();

initUi();
initAnimations();
