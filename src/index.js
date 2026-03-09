import loadHomePage from "./home.js";
import loadMenuPage from "./menu.js";
import loadAboutPage from "./about.js";
import "./style.css";

const content = document.getElementById("content");
const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

homeBtn.addEventListener("click", (e) => {
    content.innerHTML = "";
    loadHomePage();
});

menuBtn.addEventListener("click", () => {
    content.innerHTML = "";
    loadMenuPage();
});

aboutBtn.addEventListener("click", () => {
    content.innerHTML = "";
    loadAboutPage();
});