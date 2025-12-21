let candidats = [];     // Liste des candidats
let votes = {};         // Nombre de votes par candidat

// Ajouter un candidat
function ajouterCandidat() {
    let nom = document.getElementById("nomCandidat").value;

    if (nom === "") {
        alert("Veuillez entrer un nom !");
        return;
    }

    candidats.push(nom);
    votes[nom] = 0;

    document.getElementById("nomCandidat").value = "";
    majListeCandidats();
    majResultats();
}

// Mettre à jour le menu déroulant
function majListeCandidats() {
    let liste = document.getElementById("listeCandidats");
    liste.innerHTML = "";

    candidats.forEach(c => {
        let option = document.createElement("option");
        option.value = c;
        option.textContent = c;
        liste.appendChild(option);
    });
}

// Voter pour un candidat
function voter() {
    let candidat = document.getElementById("listeCandidats").value;
    if (candidat === "") {
        alert("Aucun candidat sélectionné !");
        return;
    }

    votes[candidat]++;
    majResultats();
}

// Afficher les résultats
function majResultats() {
    let ul = document.getElementById("resultats");
    ul.innerHTML = "";

    let maxVotes = 0;
    let gagnant = "";

    candidats.forEach(c => {
        let li = document.createElement("li");
        li.textContent = c + " : " + votes[c] + " vote(s)";
        ul.appendChild(li);

        if (votes[c] > maxVotes) {
            maxVotes = votes[c];
            gagnant = c;
        }
    });

    document.getElementById("gagnant").textContent =
        gagnant ? "Gagnant actuel : " + gagnant : "";
}
