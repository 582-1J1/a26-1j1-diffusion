// Objets du canvas
const canvas = document.querySelector("canvas");
const contexte = canvas.getContext("2d");

// Dimensions du canvas
const LARGEUR_CANVAS = canvas.width;
const HAUTEUR_CANVAS = canvas.height;
const CENTRE = LARGEUR_CANVAS / 2;
const MILIEU = HAUTEUR_CANVAS / 2;

// Images principales du jeu
const imgFond = new Image();
imgFond.src = "assets/images/foret-nuit.jpg";
const imgJoueur = new Image();
imgJoueur.src = "assets/images/joueur.svg";
const imgLuciole = new Image();
imgLuciole.src = "assets/images/luciole.svg";

// Sons du jeu
const sonIntro = new Audio();
sonIntro.src = "assets/sons/foret-intro.wav";
sonIntro.loop = true;
const sonCapturerLuciole = new Audio("assets/sons/capturer-luciole.wav");

// Boutons utilisés dans le jeu
let btnJouer, btnRejouer, btnFr, btnEn, btnCr;

// Boucle de jeu
let etatJeu = "intro"; // Autre états possibles : "partie", "fin"

/******************** i18n - internationalisation *****************************/
// Langue par défaut (sera changée lorsqu'on clique un bouton de langue)
let langue = 'fr';
// Structure de données des textes du UI.
const textes = {
    fr: {
        titre: "Le jardin des lucioles",
        activerSon: "Appuyez sur la barre d'espacement pour activer le son.",
        btnJouer: "JOUER",
        btnRejouer: "Rejouer",
        score: "Décompte : ",
        luciolesRestantes: "Lucioles restantes : "
    },
    en: {
        titre: "The Firefly Garden",
        activerSon: "Press the spacebar to activate sound.",
        btnJouer: "PLAY",
        btnRejouer: "Play Again",
        score: "Score: ",
        luciolesRestantes: "Remaining Fireflies: "
    },
    cr: {
        titre: "Kwâhkwâhkocês-mîkiwâhp",
        activerSon: "Nîpinâ-tâpiskâkan pîhtikwêwêpin mîyowêcik.",
        btnJouer: "MÊTÂTÂ",
        btnRejouer: "Mêtâtâ êkwa",
        score: "Wâhyaw : ",
        luciolesRestantes: "Kwâhkwâhkocêsak iskwa : "
    }
}

/******************** Écran de titre animé ************************************/
// Position du texte à animer
let positionTitre = -300;

// Joueur animé dans l'écran du titre
let joueurAnimationIntro = {
    x: 0,
    y: 0,
    dir: "droite"
};

/******************** Écran partie de jeu *************************************/
const NB_LUCIOLES = 15;
let joueur = {};
let lucioles = [];

// Gérer le déplacement du joueur avec les touches du clavier
let touchesEnfoncees = {};
const VITESSE = 5;

// Démarrage du jeu
window.addEventListener("load", initialiser);

/**
 * Permet le démarrage du jeu une fois que les ressources de 
 * la fenêtre ont été chargées.
 */
function initialiser() {
    // Gestion du clic.
    canvas.addEventListener("click", gererClic);

    // Gestion du clavier.
    document.addEventListener("keydown", gererClavier);
    document.addEventListener("keyup", gererClavier);

    // 60 ips
    setInterval(boucleJeu, 1000 / 60);
}

/**
 * Gestion des touches clavier dans le document.
 * @param {KeyboardEvent} evt Objet événement du clavier.
 */
function gererClavier(evt) {
    // Si on est dans l'intro et la barre d'espacement est relâchée, on démarre 
    // le son d'intro
    if (etatJeu === "intro" && evt.type === "keyup" && evt.key === " ") {
        sonIntro.play();
    }

    // Si on est dans la partie de jeu et une touche est enfoncée, on va 
    // consigner ce fait dans l'objet touchesEnfoncees en ajoutant une propriété
    // dans l'objet correspondant à la touche activée avec la valeur true
    if (etatJeu === "partie" && evt.type === "keydown") {
        touchesEnfoncees[evt.key.toLowerCase()] = true;
    }

    // Si on est dans la partie de jeu et une touche est relâchée, on va 
    // consigner ce fait dans l'objet touchesEnfoncees en ajoutant une prop
    // dans l'objet correspondant à la touche activée avec la valeur false
    if (etatJeu === "partie" && evt.type === "keyup") {
        touchesEnfoncees[evt.key.toLowerCase()] = false;
    }
}

/**
 * Gestion des clics sur le canvas.
 * @param {MouseEvent} evt Objet événement de la souris.
 */
function gererClic(evt) {
    // Bouton jouer
    if (etatJeu === "intro" && estSurBouton(evt, btnJouer)) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }

    // Bouton rejouer
    if (etatJeu === "fin" && estSurBouton(evt, btnRejouer)) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }

    // Bouton FR
    if (etatJeu === "intro" && estSurBouton(evt, btnFr)) {
        langue = 'fr';
    }

    // Bouton EN
    if (etatJeu === "intro" && estSurBouton(evt, btnEn)) {
        langue = 'en';
    }

    // Bouton CR (Cri des plaines)
    if (etatJeu === "intro" && estSurBouton(evt, btnCr)) {
        langue = 'cr';
    }
}

/**
 * Détecte si le pointeur de la souris est sur la zone du bouton.
 * @param {Evt} pointeur l'objet correspondant au clic de la souris.
 * @param {object} bouton un objet représentant la position et la taille du bouton. 
 * @returns {boolean} true si le clic est sur le bouton, false sinon.
 */
function estSurBouton(pointeur, bouton) {
    // Si bouton n'a pas encore été dessiné (sa valeur est undefined) on quitte
    // la fonction sans rien faire (et on retourne false évidement)
    if(!bouton) {
        return false;
    }
    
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

/**
 * Boucle principale du jeu (appelée 60 fois par seconde)
 */
function boucleJeu() {
    if (etatJeu === "intro") {
        dessinerIntro();
    }
    else if (etatJeu === "partie") {
        deplacerJoueur();
        attraperLuciole();
        dessinerPartieJeu();
    }
    else if (etatJeu === "fin") {
        dessinerFin();
    }
}

/**
 * Dessine les éléments de l'écran d'introduction animé.
 */
function dessinerIntro() {
    effacerCanvas();
    dessinerFond(0.65);
    animerTitre();
    animerPersonnage();
    contexte.font = "20px Helvetica, sans-serif";
    contexte.fillStyle = "white";
    contexte.fillText(textes[langue].activerSon, CENTRE, 60);

    /***** Boutons de langue ******/

    // Changement de couleur pour le bouton de langue active
    // Le code peut être simplifié avec l'opérateur **ternaire** JS.
    // Cet opérateur (test ? siVrai : siNon) permet de remplacer une *instruction*
    // conditionnelle par une *expression* plus compacte qui peut s'utiliser 
    // partout où une valeur est attendue. 
    // Malheureusement, nous n'avons pas eu le temps de voir ça en classe, alors
    // je vous donne la version de code naïve et longue ci-dessous (mais j'inclus 
    // aussi la version plus courte et simplifiée avec l'opérateur ternaire en 
    // commentaires plus bas)
    let couleurBouton = "#5d5d5d";
    let couleurBoutonActif = "#ddc212";
    let couleurFr = couleurBouton;
    let couleurEn = couleurBouton;
    let couleurCr = couleurBouton;
    if(langue == "fr") {
        couleurFr = couleurBoutonActif;
    }
    if(langue == "en") {
        couleurEn = couleurBoutonActif;
    }
    if(langue == "cr") {
        couleurCr = couleurBoutonActif;
    }

    // Dessiner les boutons de langues
    btnFr = dessinerBouton(LARGEUR_CANVAS - 150, HAUTEUR_CANVAS - 50, 40, 40, couleurFr, "white", "FR");
    btnEn = dessinerBouton(LARGEUR_CANVAS - 100, HAUTEUR_CANVAS - 50, 40, 40, couleurEn, "white", "EN");
    btnCr = dessinerBouton(LARGEUR_CANVAS - 50, HAUTEUR_CANVAS - 50, 40, 40, couleurCr, "white", "CR");

    // Avec l'opérateur ternaire, beaucoup plus simplement : 
    /*
    btnFr = dessinerBouton(LARGEUR_CANVAS - 150, HAUTEUR_CANVAS - 50, 40, 40, (langue=='fr') ? couleurBoutonActif : couleurBouton, "white", "FR");
    btnEn = dessinerBouton(LARGEUR_CANVAS - 100, HAUTEUR_CANVAS - 50, 40, 40, (langue=='en') ? couleurBoutonActif : couleurBouton, "white", "EN");
    btnCr = dessinerBouton(LARGEUR_CANVAS - 50, HAUTEUR_CANVAS - 50, 40, 40, (langue=='cr') ? couleurBoutonActif : couleurBouton, "white", "CR");
    */
}

/**
 * Dessine le fond de l'écran, avec un voile configurable.
 * @param {Number} opacite nombre compris entre 0 et 1 représentant l'opacité du
 *                 voile placé par dessus l'image de fond.
 */
function dessinerFond(opacite) {
    contexte.drawImage(imgFond, 0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
    contexte.fillStyle = `rgba(10, 15, 20, ${opacite})`;
    contexte.fillRect(0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
}

/**
 * Dessiner et animer le texte de l'écran de titre, puis le bouton principale
 * du jeu.
 */
function animerTitre() {
    contexte.font = "60px 'Bigelow Rules'";
    contexte.fillStyle = "rgb(193, 157, 49)";
    contexte.textAlign = "center";
    contexte.textBaseline = "middle";
    contexte.fillText(textes[langue].titre, positionTitre, MILIEU);

    // Si positionTitre < CENTRE, augmenter positionTitre par 5
    if (positionTitre < CENTRE) {
        positionTitre += 5;
    }
    else {
        // Bouton JOUER
        btnJouer = dessinerBouton(CENTRE - 50, HAUTEUR_CANVAS - 150, 100, 60
            , "rgb(193, 157, 49)", "#2e2e2e", textes[langue].btnJouer);
    }
}

/**
 * Dessiner et animer un personnage dans l'action de titre.
 */
function animerPersonnage() {
    // Dessiner le personnage dans sa position actuelle
    contexte.drawImage(imgJoueur, joueurAnimationIntro.x, joueurAnimationIntro.y);
    joueurAnimationIntro.largeur = imgJoueur.width;
    joueurAnimationIntro.hauteur = imgJoueur.height;

    // Déplacer le personnage le long du contour du canvas.
    if (joueurAnimationIntro.dir === "droite") {
        if (joueurAnimationIntro.x < LARGEUR_CANVAS - joueurAnimationIntro.largeur) {
            joueurAnimationIntro.x += 2;
        }
        else {
            joueurAnimationIntro.dir = "bas";
        }
    }
    else if (joueurAnimationIntro.dir === "bas") {
        if (joueurAnimationIntro.y < HAUTEUR_CANVAS - joueurAnimationIntro.hauteur) {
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

/**
 * Dessiner la partie de jeu.
 */
function dessinerPartieJeu() {
    effacerCanvas();
    arreterSon(sonIntro);
    dessinerFond(0.5);
    dessinerLucioles();
    dessinerJoueur();
    dessinerDecompte();
}

/**
 * Dessiner le décompte des lucioles restantes à attraper.
 */
function dessinerDecompte() {
    contexte.font = "24px Helvetica, sans-serif";
    contexte.fillStyle = "rgb(225, 220, 126)";
    contexte.textAlign = "left";
    contexte.fillText(`${textes[langue].luciolesRestantes} ${lucioles.length} / ${NB_LUCIOLES}`
        , 30, HAUTEUR_CANVAS - 40
    );
}

/**
 * Initialiser les propriétés des lucioles et du joueur dans la partie de jeu.
 */
function initialiserPartieJeu() {
    // Réinitialiser les touches enfoncées
    touchesEnfoncees = {};

    joueur.largeur = imgJoueur.width;
    joueur.hauteur = imgJoueur.height;
    joueur.x = CENTRE - joueur.largeur / 2;
    joueur.y = MILIEU - joueur.hauteur / 2;
    
    // Initialiser les lucioles
    while (lucioles.length < NB_LUCIOLES) {
        // ON crée un nouvel objet avec des propriétés x, y, largeur, hauteur et 
        // on l'ajoute au tableau de lucioles
        let uneLuciole = {};
        uneLuciole.largeur = imgLuciole.width;
        uneLuciole.hauteur = imgLuciole.height;
        uneLuciole.x = Math.floor(Math.random() * (LARGEUR_CANVAS - uneLuciole.largeur));
        uneLuciole.y = Math.floor(Math.random() * (HAUTEUR_CANVAS - uneLuciole.hauteur));
        
        // Ajoute cette luciole (uneLuciole) dans le tableau des lucioles
        // Mais seulement si la luciole n'est pas en collision avec le joueur
        if (sontEnCollision(joueur, uneLuciole) === false) {
            lucioles.push(uneLuciole);
        }

    }
}

/**
 * Dessine l'image du joueur selon ses propriétés de position.
 */
function dessinerJoueur() {
    contexte.drawImage(imgJoueur, joueur.x, joueur.y);
}

/**
 * Déplace le joueur selon la touche qui est enfoncée.
 */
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
    joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - joueur.largeur));
    joueur.y = Math.max(0, Math.min(joueur.y, HAUTEUR_CANVAS - joueur.hauteur));
}

/**
 * Détecte la collision entre joueur et luciole, joue un son le cas échéant,
 * met à jour le tableau des lucioles, et détecte la fin de jeu.
 */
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

/**
 * Dessine les lucioles selon leurs propriétés de position.
 */
function dessinerLucioles() {
    // "Traverser" le tableau des lucioles pour les afficher une par une...

    // Boucle expressive qui n'a pas besoin de compteur
    for (let uneLuciole of lucioles) {
        contexte.drawImage(imgLuciole, uneLuciole.x, uneLuciole.y);
    }

    /****** BOUCLES ALTERNATIVES *******/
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

/**
 * Arrête la lecture d'un son (en le rembobinant).
 * @param {Object} son Objet son à arrêter.
 */
function arreterSon(son) {
    son.currentTime = 0;
    son.pause();
}

/**
 * Dessine l'écran de fin, affiche les résultats, dessine le bouton REJOUER.
 */
function dessinerFin() {
    effacerCanvas();
    contexte.fillStyle = "#c3c3c3";
    contexte.fillRect(100, 100, LARGEUR_CANVAS - 200, HAUTEUR_CANVAS - 200);
    contexte.fillStyle = "black";
    let score = NB_LUCIOLES - lucioles.length;
    contexte.fillText(`${textes[langue].score} : ${score}`, CENTRE, MILIEU);
    btnRejouer = dessinerBouton(CENTRE - 75, MILIEU + 40, 150, 60
                    , "#090", "white", textes[langue].btnRejouer);
}

/**
 * Efface le canvas.
 */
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
    return {
        x, y, largeur, hauteur
    };
}