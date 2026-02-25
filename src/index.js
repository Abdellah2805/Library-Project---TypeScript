"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var StatutLivre;
(function (StatutLivre) {
    StatutLivre["Disponible"] = "DISPONIBLE";
    StatutLivre["Emprunte"] = "EMPRUNTE";
})(StatutLivre || (StatutLivre = {}));
class Library {
    constructor() {
        this.livres = [];
    }
    ajouterLivre(nouveauLivre) {
        this.livres.push(nouveauLivre);
        console.log(`✅ Ajouté : ${nouveauLivre.titre}`);
    }
    afficherInventaire() {
        console.log("\n--- MA BIBLIOTHÈQUE ---");
        this.livres.forEach(l => {
            console.log(`${l.id}. ${l.titre} (${l.statut})`);
        });
    }
    emprunter(id) {
        const livre = this.livres.find(l => l.id === id);
        if (livre) {
            livre.statut = StatutLivre.Emprunte;
            console.log(`📖 Vous avez pris : ${livre.titre}`);
        }
    }
}
const maBiblio = new Library();
const livre1 = {
    id: 1,
    titre: "L'Alchimiste",
    auteur: "Paulo Coelho",
    statut: StatutLivre.Disponible
};
maBiblio.ajouterLivre(livre1);
maBiblio.afficherInventaire();
maBiblio.emprunter(1);
maBiblio.afficherInventaire();
//# sourceMappingURL=index.js.map