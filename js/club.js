
// ---- Exercice 1 ----
const titre = document.getElementById("titre");
const infos = document.getElementsByClassName("info");
const ateliers = document.querySelectorAll(".atelier");
const choix = document.getElementById("choix");

console.log(titre.textContent);
console.log(infos.length);
console.log(ateliers.length);

console.log(document.images.length);
console.log(document.links.length);
console.log(document.forms.length);
// ---- Exercice 2 ----
titre.textContent = "Le club informatique – Inscriptions 2026";
infos[1].innerHTML = "Salle <b>B12</b>, bâtiment A";

for (let i = 0; i < infos.length; i++) {
    infos[i].classList.add("important");
}

// Afficher la classe du premier paragraphe
console.log(infos[0].className);


// ---- Exercice 3 ----
for (let i = 0; i < ateliers.length; i++) {

    ateliers[i].addEventListener("click", function(e) {

        e.target.classList.add("choisi");

        choix.textContent = "Atelier choisi : " + e.target.textContent;

    });

}
document.addEventListener("keydown", function(e) {

    console.log(e.key);

    if (e.key === "Escape") {
        choix.textContent = "Aucun atelier choisi";
    }

});


// ---- Exercice 4 ----

const formulaire = document.forms["inscription"];
const message = document.getElementById("message");

console.log(formulaire.elements.length);

const prenom = formulaire.elements["prenom"];
const niveau = formulaire.elements["niveau"];
const charte = formulaire.elements["charte"];
niveau.addEventListener("change", function(e) {

    message.textContent = "Niveau choisi : " +
        e.target.options[e.target.selectedIndex].text;

});
formulaire.addEventListener("submit", function(e) {

    e.preventDefault();

    if (prenom.value.trim() === "") {

        message.textContent = "Le prénom est obligatoire.";
        message.className = "erreur";

    } else if (!charte.checked) {

        message.textContent = "Vous devez accepter la charte.";
        message.className = "erreur";

    } else {

        message.textContent = "Bienvenue Sarra !";
        message.className = "succes";

    }

});
