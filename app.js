const nav = document.querySelector("nav");
const bar = document.getElementById("bar");

bar.addEventListener("click", () => {
    nav.classList.toggle("show");
    if(bar.classList.contains("fa-bars")) {
        bar.classList.replace("fa-bars", "fa-xmark");
    }
    else {
        bar.classList.replace("fa-xmark", "fa-bars");
    }
});
















