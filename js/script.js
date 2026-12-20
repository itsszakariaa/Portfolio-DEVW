const body = document.querySelector("body");
const bouton = document.querySelector(".btn-sombre");

function basculer() {
    body.classList.toggle("sombre");
    if (body.classList.contains("sombre") === true) {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }
}

bouton.addEventListener("click", basculer);
