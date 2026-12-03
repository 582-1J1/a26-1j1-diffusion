// Objets du canvas
const canvas = document.querySelector("canvas");
const contexte = canvas.getContext("2d");

/***************************** i18n ****************************/
// Langue par défaut du jeu
let langue = "fr";
// Objet contenant tous les textes du jeu dans les langues disponibles
const textes = {
    fr: {
        activerSon: "Appuyez une touche pour activer le son",
        titre: "Le jardin des lucioles",
        boutonJouer: "JOUER"
    },
    en: {
        activerSon: "Press any key to activate sound",
        titre: "The Garden of the Fireflies",
        boutonJouer: "PLAY"
    },
    ru: {
        activerSon: "Нажмите любую клавишу, чтобы включить звук",
        titre: "Сад светлячков",
        boutonJouer: "ИГРАТЬ"
    },
    ar: {
        activerSon: "اضغط على أي مفتاح لتفعيل الصوت",
        titre: "حديقة اليراعات",
        boutonJouer: "العب"
    }
};

console.log("Le mot JOUER en russe avec . : ", textes.ru.boutonJouer);
console.log("Le mot JOUER en russe avec [] : ", textes["ru"].boutonJouer);

// Dimensions du canvas
const LARGEUR_CANVAS = canvas.width;
const HAUTEUR_CANVAS = canvas.height;
const CENTRE = LARGEUR_CANVAS / 2;
const MILIEU = HAUTEUR_CANVAS / 2;

// Boutons utilisés dans le jeu
let btnJouer, btnRejouer, btnFr, btnEn;

// Dimensions des lucioles et du joueur
const LARGEUR_LUCIOLE = 40;
const HAUTEUR_LUCIOLE = 40;
const LARGEUR_JOUEUR = 56;
const HAUTEUR_JOUEUR = 56;

// Définir les images principales du jeu
const imgFond = new Image();
imgFond.src = "assets/images/foret-nuit.jpg";
const imgJoueur = new Image();
imgJoueur.src = "assets/images/joueur.svg";
const imgLuciole = new Image();
imgLuciole.src = "assets/images/luciole.svg";

// Définir les sons à utiliser dans le jeu
// Son de l'écran d'intro
const sonIntro = new Audio();
sonIntro.src = "assets/sons/foret-intro.wav";
// Le configurer pour faire jouer en boucle
sonIntro.loop = true;

// Son pour capturer une luciole
const sonCapturerLuciole = new Audio("assets/sons/capturer-luciole.wav");

// Boucle de jeu
let etatJeu = "intro"; // Autre états possibles : "partie", "fin"

// Écran de titre animé
let positionTitre = -300;

// Joueur animé dans l'écran du titre
let joueurAnimationIntro = {
    x: 0,
    y: 0,
    dir: "droite"
};


// Info du joueur et des lucioles
const NB_LUCIOLES = 15;
let joueur = {};
let lucioles = []; // length = 0

// Gérer le déplacement du joueur
let touchesEnfoncees = {};
const VITESSE = 5;

// Gérer le démarrage du jeu
window.addEventListener("load", initialiser);

/**
 * Permet le démarrage du jeu une fois que les ressources de 
 * la fenêtre ont été chargées.
 */
function initialiser() {
    // Détecter le clic de la souris
    canvas.addEventListener("click", gererClic);

    // Détecter les touches clavier
    document.addEventListener("keydown", gererClavier);
    document.addEventListener("keyup", gererClavier);

    // Répéter le code animerTitre 60 fois par seconde
    // On utilise les "minuteries" JS : 
    // setTimeout/setInterval/requestAnimationFrame
    // Pour arrêter une minuterie : clearInterval/clearTimeout/cancelAnimationFrame
    setInterval(boucleJeu, 1000 / 60);
}

function gererClavier(evt) {
    // Si on est dans l'intro et la barre d'espacement est relâchée, on démarre 
    // le son d'intro
    if (etatJeu === "intro" && evt.type === "keyup" && evt.key === " ") {
        console.log("Le son est démarré");
        sonIntro.play();
    }

    // Si on est dans la partie de jeu et une touche est enfoncée, on va 
    // consigner ce fait dans l'objet touchesEnfoncees en ajoutant une prop
    // dans l'objet avec la valeur true
    if (etatJeu === "partie" && evt.type === "keydown") {
        touchesEnfoncees[evt.key.toLowerCase()] = true;
    }

    // Si on est dans la partie de jeu et une touche est relâchée, on va 
    // consigner ce fait dans l'objet touchesEnfoncees en ajoutant une prop
    // dans l'objet avec la valeur false
    if (etatJeu === "partie" && evt.type === "keyup") {
        touchesEnfoncees[evt.key.toLowerCase()] = false;
    }

    console.log("L'objet touchesEnfoncees : ", touchesEnfoncees);
}

function gererClic(evt) {
    // Bouton jouer
    if (etatJeu === "intro" && estSurBouton(evt, btnJouer)) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }

    // Bouton FR
    if (etatJeu === "intro" && estSurBouton(evt, btnFr)) {
        console.log("On change la langue vers le français");
    }

    // Bouton EN
    if (etatJeu === "intro" && estSurBouton(evt, btnEn)) {
        console.log("On change la langue vers l'anglais");
    }

    // Bouton rejouer
    if (etatJeu === "fin" && estSurBouton(evt, btnRejouer)) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }
}

/**
 * Détecte si le pointeur de la souris est sur la zone du bouton.
 * @param {Evt} pointeur l'objet correspondant au clic de la souris.
 * @param {object} bouton un objet représentant la position et la taille du bouton. 
 * @returns {boolean} true si le clic est sur le bouton, false sinon.
 */
function estSurBouton(pointeur, bouton) {
    let x = pointeur.offsetX;
    let y = pointeur.offsetY;

    if (x > bouton.x && x < bouton.x + bouton.largeur
        && y > bouton.y && y < bouton.y + bouton.hauteur) {
        return true;
    }
    else {
        return false;
    }
}

function boucleJeu() {
    if (etatJeu === "intro") {
        dessinerIntro();
    }
    else if (etatJeu === "partie") {
        // Déplacer le joueur
        deplacerJoueur();
        // Attraper des lucioles
        attraperLuciole();
        // Dessine l'écran de la partie
        dessinerPartieJeu();
    }
    else if (etatJeu === "fin") {
        dessinerFin();
    }
}

function dessinerIntro() {
    effacerCanvas();

    // Image de fond
    dessinerFond(0.65);

    // Titre animé
    animerTitre();

    // Animer le personnage
    animerPersonnage();

    // Instructions pour activer le son
    contexte.font = "20px Helvetica, sans-serif";
    contexte.fillText(textes[langue].activerSon, CENTRE, 60);


    btnFr = dessinerBouton(LARGEUR_CANVAS - 150, HAUTEUR_CANVAS - 50, 40, 40, "rgb(171, 91, 0)", "white", "FR");
    btnEn = dessinerBouton(LARGEUR_CANVAS - 100, HAUTEUR_CANVAS - 50, 40, 40, "rgb(60, 0, 171)", "white", "EN");
}

function dessinerFond(opacite) {
    contexte.drawImage(imgFond, 0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
    // Calcul de la valeur couleur par ***concaténation***
    // contexte.fillStyle = "rgba(10, 15, 20, " + opacite + ")";
    // Calcul de la valeur couleur par litéraux de gabarit (template literal)
    // Interpolation de variable
    contexte.fillStyle = `rgba(10, 15, 20, ${opacite})`;

    contexte.fillRect(0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
}

function animerTitre() {
    // Titre du jeu
    contexte.font = "60px 'Bigelow Rules'";
    contexte.fillStyle = "rgb(193, 157, 49)";
    contexte.textAlign = "center";
    contexte.textBaseline = "middle";
    contexte.fillText("Le jardin des lucioles", positionTitre, MILIEU);

    // Si positionTitre < CENTRE
    // Alors augmenter positionTitre par 5
    if (positionTitre < CENTRE) {
        // positionTitre = positionTitre + 5;
        positionTitre += 5;
    }
    else {
        // Bouton d'action (pour passer à l'écran de partie de jeu)
        btnJouer = dessinerBouton(CENTRE - 50, HAUTEUR_CANVAS - 150, 100, 60, "rgb(193, 157, 49)", "#2e2e2e", "JOUER");
    }
}

function animerPersonnage() {
    // Dessiner le personnage dans sa position actuelle
    contexte.drawImage(imgJoueur, joueurAnimationIntro.x, joueurAnimationIntro.y);

    // Déplacer le personnage le long du contour du canvas.
    if (joueurAnimationIntro.dir === "droite") {
        if (joueurAnimationIntro.x < LARGEUR_CANVAS - LARGEUR_JOUEUR) {
            // joueurAnimationIntro.x = joueurAnimationIntro.x + 2;
            joueurAnimationIntro.x += 2;
        }
        else {
            joueurAnimationIntro.dir = "bas";
        }
    }
    else if (joueurAnimationIntro.dir === "bas") {
        if (joueurAnimationIntro.y < HAUTEUR_CANVAS - HAUTEUR_JOUEUR) {
            joueurAnimationIntro.y += 5;
        }
        else {
            joueurAnimationIntro.dir = "gauche";
        }
    }
    else if (joueurAnimationIntro.dir === "gauche") {
        if (joueurAnimationIntro.x > 0) {
            joueurAnimationIntro.x -= 10;
        }
        else {
            joueurAnimationIntro.dir = "haut";
        }
    }
    else if (joueurAnimationIntro.dir === "haut") {
        if (joueurAnimationIntro.y > 0) {
            joueurAnimationIntro.y -= 2;
        }
        else {
            joueurAnimationIntro.dir = "droite";
        }
    }
}

function dessinerPartieJeu() {
    // Vider le canvas
    effacerCanvas();

    // Arrêter le son sonIntro
    arreterSon(sonIntro);

    // Dessiner le fond
    dessinerFond(0.5);

    // Dessiner les lucioles
    dessinerLucioles();

    // Dessiner le joueur
    dessinerJoueur();

    // Dessiner le décompte des lucioles restantes
    dessinerDecompte();
}

function dessinerDecompte() {
    contexte.font = "24px Helvetica, sans-serif";
    contexte.fillStyle = "rgb(225, 220, 126)";
    contexte.textAlign = "left";
    contexte.fillText(`Lucioles restantes : ${lucioles.length} / ${NB_LUCIOLES}`
        , 30, HAUTEUR_CANVAS - 40
    );
}

function initialiserPartieJeu() {
    // Réinitialiser l'objet qui contient l'information sur les touches enfoncées.
    touchesEnfoncees = {};

    // Définir la position initiale du joueur
    joueur.x = CENTRE - LARGEUR_JOUEUR / 2;
    joueur.y = MILIEU - HAUTEUR_JOUEUR / 2;
    joueur.largeur = LARGEUR_JOUEUR;
    joueur.hauteur = HAUTEUR_JOUEUR;

    // Définir les positions aléatoires de NB_LUCIOLES lucioles
    while (lucioles.length < NB_LUCIOLES) {
        // ON crée un nouvel objet avec des positionx x et y aléatoires et on l'ajoute au tableau de lucioles
        let uneLuciole = {};
        uneLuciole.x = Math.floor(Math.random() * (LARGEUR_CANVAS - LARGEUR_LUCIOLE));
        uneLuciole.y = Math.floor(Math.random() * (HAUTEUR_CANVAS - HAUTEUR_LUCIOLE));
        uneLuciole.largeur = LARGEUR_LUCIOLE;
        uneLuciole.hauteur = HAUTEUR_LUCIOLE;

        // Pousse cette luciole (uneLuciole) dans le tableau des lucioles
        // Seulement si la luciole n'est pas en collision avec le joueur
        if (sontEnCollision(joueur, uneLuciole) === false) {
            lucioles.push(uneLuciole);
        }

    }
    // Pour tester mon code, afficher les deux variables dans la console
    console.log("Variable 'joueur' : ", joueur);
    console.log("Variable 'lucioles' : ", lucioles);

}

function dessinerJoueur() {
    contexte.drawImage(imgJoueur, joueur.x, joueur.y);
}

function deplacerJoueur() {
    // Vers la gauche... 
    if (touchesEnfoncees.a || touchesEnfoncees.arrowleft) {
        // ... on retranche à la position x
        joueur.x -= VITESSE;
    }
    // Vers la droite... 
    if (touchesEnfoncees.d || touchesEnfoncees.arrowright) {
        // ... on ajoute à la position x
        joueur.x += VITESSE;
    }
    // Vers le haut...
    if (touchesEnfoncees.w || touchesEnfoncees.arrowup) {
        // ... on retranche à la position y
        joueur.y -= VITESSE;
    }
    // Vers le bas...
    if (touchesEnfoncees.s || touchesEnfoncees.arrowdown) {
        // ... on ajoute à la position y
        joueur.y += VITESSE;
    }

    // Limiter le déplacement en X et en Y pour ne pas permettre au joueur de 
    // sortir de l'aire de jeu
    joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - LARGEUR_JOUEUR));
    joueur.y = Math.max(0, Math.min(joueur.y, HAUTEUR_CANVAS - HAUTEUR_JOUEUR));
}

function attraperLuciole() {
    // Créer un tableau des lucioles restantes
    let luciolesRestantes = [];
    for (let uneLuciole of lucioles) {
        // Si la luciole est en collision on joue le son adéquat
        // Sinon, on ajoute la luciole au tableau luciolesRestantes.
        if (sontEnCollision(joueur, uneLuciole) === true) {
            // On jour le son de collision
            sonCapturerLuciole.currentTime = 0;
            sonCapturerLuciole.play();

            // Tester les prochaines lignes (mais il faut changer dessinerJoueur aussi)
            // joueur.largeur += 10;
            // joueur.hauteur += 10;
        }
        else {
            luciolesRestantes.push(uneLuciole);
        }
    }
    // On remplace le contenu du tableau lucioles par le contenu du tableau
    // luciolesRestantes
    lucioles = luciolesRestantes;

    // Détecter la fin de la partie
    // Si le tableau lucioles est vide, la partie est terminée
    // Donc l'état du jeu doit être changé pour "fin"
    if (lucioles.length === 0) {
        etatJeu = "fin";
    }
}

function dessinerLucioles() {
    // Boucler dans le tableau des lucioles pour les afficher une par une...

    // Boucle qui a besoin d'un compteur séparé.
    /*
    let i = 0;
    while (i < lucioles.length) {
        contexte.drawImage(imgLuciole, lucioles[i].x, lucioles[i].y);
        i++;
    }
    */

    // Boucle avec compteur intégré
    /*
    for (let i = 0; i < lucioles.length; i++) {
        contexte.drawImage(imgLuciole, lucioles[i].x, lucioles[i].y);
    }
    */

    // Boucle expressive qui n'a pas besoin de compteur
    for (let uneLuciole of lucioles) {
        contexte.drawImage(imgLuciole, uneLuciole.x, uneLuciole.y);
    }

}

/**
 * Détecter s'il y a "collision" (superposition) entre deux objets dans le canvas.
 * @param {object} obj1 Un objet du jeu qui a les propriétés x, y, largeur et hauteur.
 * @param {object} obj2 Un objet du jeu qui a les propriétés x, y, largeur et hauteur.
 * @returns {boolean} vrai si les deux objets se superposent et faux sinon.
 */
function sontEnCollision(obj1, obj2) {
    // Raisonnement en pseudocode:
    // SI le côté droite de obj1 est à droite (>) du côté gauche de obj2
    // ET le coté gauche de obj1 est à gauche (<) du côté droite de obj2
    // ET le côté bas de obj1 est en bas (>) du côté haut de obj2
    // ET le côté haut de obj1 est en haut (<) du côté bas de obj2
    let obj1G = obj1.x;
    let obj1D = obj1.x + obj1.largeur;
    let obj1H = obj1.y;
    let obj1B = obj1.y + obj1.hauteur;
    let obj2G = obj2.x;
    let obj2D = obj2.x + obj2.largeur;
    let obj2H = obj2.y;
    let obj2B = obj2.y + obj2.hauteur;

    if (obj1D > obj2G
        && obj1G < obj2D
        && obj1B > obj2H
        && obj1H < obj2B) {
        return true;
    }
    else {
        return false;
    }
}

/*
// Test de la fonction de collision
let personnageA = { x: 200, y: 300, largeur: 100, hauteur: 100 };
let personnageB = { x: 275, y: 250, largeur: 100, hauteur: 100 };
let testCollisionAetB = sontEnCollision(personnageA, personnageB);
console.log("A et B sont-ils en collision ? ", testCollisionAetB);
*/

function arreterSon(son) {
    // Rembobiner le son d'intro
    son.currentTime = 0;
    // Et l'arrêter (mettre sur pause)
    son.pause();
}

function dessinerFin() {
    effacerCanvas();
    contexte.fillStyle = "#c3c3c3";
    contexte.fillRect(100, 100, LARGEUR_CANVAS - 200, HAUTEUR_CANVAS - 200);
    contexte.fillStyle = "black";
    let score = NB_LUCIOLES - lucioles.length;
    // contexte.fillText("Score : " + score, CENTRE, MILIEU);
    contexte.fillText(`Score : ${score}`, CENTRE, MILIEU);

    // Afficher bouton "Rejouer"
    btnRejouer = dessinerBouton(CENTRE - 75, MILIEU + 40, 150, 60, "#090", "white", "Rejouer");

}

function effacerCanvas() {
    contexte.clearRect(0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
}


/**
 * Dessine une zone d'action ("bouton") dans le canvas.
 * 
 * @param {Number} x position en X du bouton.
 * @param {Number} y position en Y du bouton.
 * @param {Number} largeur largeur du bouton.
 * @param {Number} hauteur hauteur du bouton.
 * @param {String} couleurFond couleur de fond.
 * @param {String} couleurTexte couleur du texte.
 * @param {String} texte Texte à afficher sur le bouton.
 * 
 * @returns {void}
 */
function dessinerBouton(x, y, largeur, hauteur, couleurFond, couleurTexte, texte) {
    // Dessine le rectangle
    contexte.fillStyle = couleurFond;
    contexte.fillRect(x, y, largeur, hauteur);

    // Écrire le texte
    contexte.fillStyle = couleurTexte;
    contexte.font = "20px Eater, sans-serif";
    contexte.textAlign = "center";
    contexte.textBaseline = "middle";
    contexte.fillText(texte, x + largeur / 2, y + hauteur / 2);

    // Retourne les coordonnées du bouton qui vient d'être dessiné.
    let coordBouton = {
        x: x,
        y: y,
        largeur: largeur,
        hauteur: hauteur
    }
    return coordBouton;
}


/*****************************************/
/* Tests avec les tableaux et les objets */

let nomEtudiante = "Julie";
let ageEtudiante = 19;
let noteEtudiante = 85;

// Ou mieux, avec un tableau (Array)
let infoEtudiante = ["Julie", 19, 85, false, "4383698569"];
console.log("Taille (length) du tableau infoEtudiantes : ", infoEtudiante.length);


// On affiche le nom et l'âge dans la console
// On affiche le nom et l'âge dans la console
console.log("Le prénom de l'étudiante est ", infoEtudiante[0]);
console.log("L'âge de l'étudiante est ", infoEtudiante[1]);

// Encore mieux, avec un objet (Object)
let infoEtudianteObjet = { prenom: "Julie", age: 19, note: 85, estTempsPlein: false, tel: "4383656325" };
console.log("Prénom : ", infoEtudianteObjet.prenom);
console.log("Note : ", infoEtudianteObjet.note);

// Pour ajouter une valeur dans l'objet, DEUX méthodes
// Méthode 1 : avec l'opérateur d'accès aux props des objets (le .)
infoEtudianteObjet.courriel = "test@test.com";

// Méthode 2 : avec l'opérateur d'accès aux éléments de tableaux (les [])
// Syntaxe des "tableaux associatifs"
infoEtudianteObjet["nomFamille"] = "Bégin";

console.log("Objet infoEtudianteObjet : ", infoEtudianteObjet);

console.log("Prénom (avec la syntaxe des tableaux associatifs) : "
    , infoEtudianteObjet["prenom"]);

