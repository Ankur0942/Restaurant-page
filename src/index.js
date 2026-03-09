import loadHomePage from "./home.js";
import loadMenuPage from "./menu.js";
import loadAboutPage from "./about.js";
import "./style.css";

const content = document.getElementById("content");
const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

const setActiveBtn = (btn) => {
    document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
};

homeBtn.addEventListener("click", () => {
    setActiveBtn(homeBtn);
    content.innerHTML = "";
    loadHomePage();
});

menuBtn.addEventListener("click", () => {
    setActiveBtn(menuBtn);
    content.innerHTML = "";
    loadMenuPage();
});

aboutBtn.addEventListener("click", () => {
    setActiveBtn(aboutBtn);
    content.innerHTML = "";
    loadAboutPage();
});

homeBtn.classList.add("active");
loadHomePage();