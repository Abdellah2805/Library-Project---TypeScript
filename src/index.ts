
enum StatutLivre {
    Disponible = "DISPONIBLE",
    Emprunte = "EMPRUNTE"
}

interface ILivre {
    id: number;
    titre: string;
    auteur: string;
    statut: StatutLivre;
}


class Library {
    private livres: ILivre[] = []; 

    
    ajouterLivre(nouveauLivre: ILivre): void {
        this.livres.push(nouveauLivre);
        console.log(`✅ Ajouté : ${nouveauLivre.titre}`);
    }

   
    afficherInventaire(): void {
        console.log("\n--- MA BIBLIOTHÈQUE ---");
        this.livres.forEach(l => {
            console.log(`${l.id}. ${l.titre} (${l.statut})`);
        });
    }

    
    emprunter(id: number): void {
        const livre = this.livres.find(l => l.id === id);
        if (livre) {
            livre.statut = StatutLivre.Emprunte;
            console.log(`📖 Vous avez pris : ${livre.titre}`);
        }
    }
}


const maBiblio = new Library();

const livre1: ILivre = {
    id: 1,
    titre: "L'Alchimiste",
    auteur: "Paulo Coelho",
    statut: StatutLivre.Disponible
};

maBiblio.ajouterLivre(livre1);
maBiblio.afficherInventaire();
maBiblio.emprunter(1);
maBiblio.afficherInventaire();