# 1J1 - Aide-mémoire pour l'examen final
## Résumé détaillé de la matière du cours A2026 (groupe 2)

---

## Table des matières
1. [Fondamentaux de JavaScript](#fondamentaux-de-javascript)
2. [Structures de contrôle](#structures-de-contrôle)
3. [Tableaux (Arrays)](#tableaux-arrays)
4. [Objets](#objets)
5. [Fonctions](#fonctions)
6. [Canvas et dessin 2D](#canvas-et-dessin-2d)
7. [Événements et interactivité](#événements-et-interactivité)
8. [Minuteries et boucle de jeu](#minuteries-et-boucle-de-jeu)
9. [Gestion des ressources](#gestion-des-ressources)
10. [Concepts appliqués au jeu](#concepts-appliqués-au-jeu)
11. [Séance 28 : boutons, internationalisation et dimensions des images](#séance-28-boutons-internationalisation-et-dimensions-des-images)

---

## Fondamentaux de JavaScript

### Variables et constantes
- **Variable (`let`)** : Déclare une variable qui peut changer de valeur
  ```javascript
  let nombreLucioles = 15;
  nombreLucioles = 10; // Peut être modifiée
  ```
  
- **Constante (`const`)** : Déclare une constante dont la valeur ne peut pas être modifiée
  ```javascript
  const LARGEUR_CANVAS = 800;
  // LARGEUR_CANVAS = 900; // Erreur !
  ```

- **Convention de nommage** : Utiliser `camelCase` pour les variables et `SCREAMING_SNAKE_CASE` pour les constantes
  ```javascript
  const LARGEUR_JOUEUR = 56;
  let positionJoueurX = 100;
  ```

### Types de données simples
- **String (chaîne de caractères)** : Texte entre guillemets
  ```javascript
  let nom = "Julie";
  let message = 'Bonjour';
  ```

- **Number (nombre)** : Entier ou décimal
  ```javascript
  let age = 19;
  let temperature = 23.5;
  ```

- **Boolean (booléen)** : `true` ou `false`
  ```javascript
  let estTempsPlein = false;
  ```

- **undefined** : Valeur par défaut d'une variable non initialisée
  ```javascript
  let valeur; // vaut undefined
  ```

### Opérateurs arithmétiques
```javascript
let a = 10;
let b = 3;

console.log(a + b);  // 13 (addition)
console.log(a - b);  // 7  (soustraction)
console.log(a * b);  // 30 (multiplication)
console.log(a / b);  // 3.333... (division)
console.log(a % b);  // 1  (modulo - reste de division)
```

### Incrémentation et décrémentation
```javascript
let compteur = 5;
compteur++;    // 6 (incrémentation)
compteur--;    // 5 (décrémentation)
compteur += 3; // 8 (ajouter 3)
compteur -= 2; // 6 (retrancher 2)
```

### Conversion de types
```javascript
let texte = "42";
let nombre = Number(texte);  // 42 (nombre)
let texte2 = "15" + 5;       // "155" (concaténation, pas addition)
let nombre2 = Number("15") + 5; // 20 (addition)
```

### Opérateur typeof
```javascript
typeof 5;         // "number"
typeof "hello";   // "string"
typeof true;      // "boolean"
typeof undefined; // "undefined"
```

### Littéraux de gabarit (Template Literals)
Permet d'insérer des variables dans une chaîne avec backticks `` ` `` :
```javascript
let nom = "Alice";
let age = 20;
console.log(`Je m'appelle ${nom} et j'ai ${age} ans`);
// Affiche : Je m'appelle Alice et j'ai 20 ans

contexte.fillText(`Lucioles restantes : ${lucioles.length} / ${NB_LUCIOLES}`, 30, 460);
```

---

## Structures de contrôle

### Comparaisons et opérateurs logiques
- **Opérateurs de comparaison** : `>`, `<`, `>=`, `<=`, `===`, `!==`
  ```javascript
  5 > 3;      // true
  10 <= 10;   // true
  "5" === 5;  // false (types différents)
  5 !== 3;    // true
  ```

- **Opérateurs logiques** : `&&` (ET), `||` (OU), `!` (NON)
  ```javascript
  if (age > 18 && estTempsPlein === true) {
      console.log("Étudiant majeur temps plein");
  }
  
  if (jour === "samedi" || jour === "dimanche") {
      console.log("Fin de semaine");
  }
  
  if (!(age < 18)) {
      console.log("Pas un mineur");
  }
  ```

### Instruction conditionnelle `if`
```javascript
if (condition) {
    // Code exécuté si la condition est true
}
```

### Instructions conditionnelles `if...else`
```javascript
if (condition) {
    // Code si condition est true
}
else {
    // Code si condition est false
}
```

### Instructions conditionnelles `if...else if...else`
```javascript
let etatJeu = "intro";

if (etatJeu === "intro") {
    dessinerIntro();
}
else if (etatJeu === "partie") {
    dessinerPartieJeu();
}
else if (etatJeu === "fin") {
    dessinerFin();
}
else {
    console.log("État inconnu");
}
```

### Opérateur ternaire : choisir une valeur
L'opérateur ternaire est une façon compacte de choisir une valeur selon une condition. Il s'écrit avec trois parties :

```javascript
condition ? valeurSiVrai : valeurSiFaux
```

Le programme évalue d'abord la condition. Si elle vaut `true`, l'expression prend la valeur située après `?`. Sinon, elle prend la valeur située après `:`.

Par exemple, une condition `if...else` peut choisir la couleur d'un bouton :

```javascript
let couleur;

if (langue === "fr") {
    couleur = "jaune";
}
else {
    couleur = "grise";
}
```

La même décision peut s'écrire avec un ternaire :

```javascript
let couleur = (langue === "fr") ? "jaune" : "grise";
```

Une instruction `if...else` détermine quelles instructions exécuter. L'opérateur ternaire, lui, est une **expression** : il produit une valeur. Cette valeur peut donc être affectée à une variable ou passée directement à une fonction :

```javascript
contexte.fillText(
    langue === "fr" ? "JOUER" : "PLAY",
    CENTRE,
    MILIEU
);
```

Le ternaire est utile lorsqu'il faut choisir entre deux valeurs simples. Pour plusieurs instructions ou plusieurs décisions distinctes, un `if...else` reste souvent plus clair. Évitez également d'imbriquer plusieurs ternaires au début : cela rend la lecture plus difficile.

---

## Tableaux (Arrays)

### Création et accès
```javascript
// Créer un tableau
let lucioles = [];  // Tableau vide
let nombres = [1, 2, 3, 4, 5];
let donnees = [5, "Alice", true, 23.5];

// Accéder aux éléments (index commence à 0)
console.log(nombres[0]);  // 1
console.log(nombres[2]);  // 3

// Modifier un élément
nombres[1] = 10;  // Maintenant [1, 10, 3, 4, 5]

// Propriété length (longueur)
console.log(nombres.length);  // 5
```

### Méthode `push()` - ajouter un élément à la fin
```javascript
let lucioles = [];
let uneLuciole = { x: 100, y: 200 };
lucioles.push(uneLuciole);
console.log(lucioles.length);  // 1

// Ajouter plusieurs éléments
lucioles.push({ x: 150, y: 250 }, { x: 200, y: 300 });
console.log(lucioles.length);  // 3
```

### Boucle `while`
```javascript
let i = 0;
while (i < 5) {
    console.log("Itération " + i);
    i++;
}
// Affiche : Itération 0, 1, 2, 3, 4

// Exemple du jeu : ajouter des lucioles
while (lucioles.length < NB_LUCIOLES) {
    let uneLuciole = {
        x: Math.floor(Math.random() * LARGEUR_CANVAS),
        y: Math.floor(Math.random() * HAUTEUR_CANVAS)
    };
    lucioles.push(uneLuciole);
}
```

### Boucle `for`
```javascript
// Boucle classique avec compteur
for (let i = 0; i < 5; i++) {
    console.log("Itération " + i);
}

// Exemple du jeu : afficher les lucioles
for (let i = 0; i < lucioles.length; i++) {
    contexte.drawImage(imgLuciole, lucioles[i].x, lucioles[i].y);
}
```

### Boucle `for...of` (boucle expressive)
```javascript
// Boucle simple sans compteur - meilleure lisibilité
for (let uneLuciole of lucioles) {
    contexte.drawImage(imgLuciole, uneLuciole.x, uneLuciole.y);
}

// Peut être utilisée pour tout type de tableau
for (let element of [10, 20, 30]) {
    console.log(element);
}
```

### Créer un tableau à partir d'un autre
```javascript
// Créer un nouveau tableau sans éléments qui satisfont une condition
let luciolesRestantes = [];
for (let uneLuciole of lucioles) {
    if (sontEnCollision(joueur, uneLuciole) === false) {
        luciolesRestantes.push(uneLuciole);
    }
}
// Remplacer l'ancien tableau
lucioles = luciolesRestantes;
```

---

## Objets

### Créer un objet avec la notation par paires clé-valeur
```javascript
// Objet vide
let joueur = {};

// Objet avec des propriétés
let joueur = {
    x: 100,
    y: 200,
    largeur: 56,
    hauteur: 56,
    vitesse: 5
};

// Différents types de valeurs
let etudiant = {
    prenom: "Julie",
    age: 19,
    note: 85,
    estTempsPlein: false,
    tel: "4383656325"
};
```

### Accéder aux propriétés

**Syntaxe avec le point (.)** - Recommandée pour les noms simples :
```javascript
console.log(joueur.x);        // 100
console.log(joueur.largeur);  // 56
joueur.x = 150;               // Modifier la valeur
```

**Syntaxe des tableaux associatifs ([ ])** - Utilisée pour les noms dynamiques ou composés :
```javascript
console.log(joueur["x"]);        // 100
console.log(joueur["largeur"]);  // 56
joueur["x"] = 150;               // Modifier la valeur
```

La notation avec crochets peut aussi utiliser une variable comme nom de propriété. C'est essentiel lorsque le nom de la propriété n'est connu qu'au moment de l'exécution :

```javascript
let langue = "fr";
let textes = {
    fr: { boutonJouer: "JOUER" },
    en: { boutonJouer: "PLAY" }
};

console.log(textes[langue].boutonJouer); // "JOUER"

langue = "en";
console.log(textes[langue].boutonJouer); // "PLAY"
```

Ici, `textes[langue]` signifie « accéder à la propriété dont le nom est contenu dans la variable `langue` ». Si `langue` vaut `"en"`, le programme lit `textes.en`. À l'inverse, `textes.langue` chercherait une propriété qui s'appelle littéralement `langue`. Les crochets conviennent donc à un choix variable, comme la langue de l'interface; le point est pratique lorsque le nom de propriété est fixe.

### Ajouter de nouvelles propriétés
```javascript
let joueur = { x: 100, y: 200 };

// Ajouter avec le point
joueur.nom = "Alice";

// Ajouter avec la syntaxe des tableaux associatifs
joueur["vitesse"] = 5;

console.log(joueur);  
// { x: 100, y: 200, nom: "Alice", vitesse: 5 }
```

### Propriétés communes pour les éléments du jeu
```javascript
let objet = {
    x: 100,          // Position horizontale (en pixels)
    y: 200,          // Position verticale (en pixels)
    largeur: 40,     // Largeur de l'objet
    hauteur: 40,     // Hauteur de l'objet
    vitesse: 5,      // Vitesse de déplacement (optionnel)
    direction: "droite" // Direction (optionnel)
};
```

---

## Fonctions

### Déclarer une fonction
```javascript
function nomFonction(parametre1, parametre2) {
    // Corps de la fonction
    console.log(parametre1 + parametre2);
}

// Appeler la fonction
nomFonction(5, 3);  // Affiche 8
```

### Fonction avec valeur de retour
```javascript
function additionner(a, b) {
    return a + b;
}

let resultat = additionner(5, 3);  // resultat = 8

function sontEnCollision(obj1, obj2) {
    if (obj1D > obj2G && obj1G < obj2D && obj1B > obj2H && obj1H < obj2B) {
        return true;
    }
    else {
        return false;
    }
}
```

### Nomenclature et convention
- Utiliser des **noms descriptifs** (camelCase)
  ```javascript
  function initialiserPartieJeu() { ... }
  function deplacerJoueur() { ... }
  function attraperLuciole() { ... }
  ```

- Utiliser des **verbes** pour les fonctions qui font quelque chose
  ```javascript
  function dessinerJoueur() { ... }
  function calculerDistance() { ... }
  ```

### Portée des variables
- **Portée globale** : Variable accessible partout
  ```javascript
  let joueur = {}; // Globale
  
  function utiliserJoueur() {
      console.log(joueur.x);  // Accessible
  }
  ```

- **Portée locale** : Variable accessible seulement dans la fonction
  ```javascript
  function maFonction() {
      let variableLocale = 10;  // Locale à maFonction
      console.log(variableLocale);
  }
  
  console.log(variableLocale);  // Erreur ! Pas accessible
  ```

### Documentation JSDoc
```javascript
/**
 * Détecter s'il y a "collision" entre deux objets dans le canvas.
 * @param {object} obj1 Un objet du jeu avec x, y, largeur et hauteur.
 * @param {object} obj2 Un objet du jeu avec x, y, largeur et hauteur.
 * @returns {boolean} true si les objets se superposent, false sinon.
 */
function sontEnCollision(obj1, obj2) {
    // ...
    return true;
}
```

---

## Canvas et dessin 2D

### Récupérer l'élément Canvas et son contexte
```javascript
const canvas = document.querySelector("canvas");
const contexte = canvas.getContext("2d");

// Ou avec un ID
// const canvas = document.getElementById("monCanvas");
```

### Dimensions du Canvas
```javascript
const LARGEUR_CANVAS = canvas.width;   // 800
const HAUTEUR_CANVAS = canvas.height;  // 500
const CENTRE = LARGEUR_CANVAS / 2;     // 400
const MILIEU = HAUTEUR_CANVAS / 2;     // 250
```

### Effacer le Canvas
```javascript
function effacerCanvas() {
    contexte.clearRect(0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
}
```

### Dessiner des formes

**Rectangle rempli** :
```javascript
contexte.fillStyle = "rgb(193, 157, 49)";  // Couleur
contexte.fillRect(x, y, largeur, hauteur);
```

**Rectangle avec couleur RGBA (transparence)** :
```javascript
contexte.fillStyle = "rgba(10, 15, 20, 0.5)";  // 0.5 = 50% d'opacité
contexte.fillRect(0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
```

### Afficher du texte
```javascript
contexte.font = "20px Helvetica, sans-serif";
contexte.fillStyle = "rgb(225, 220, 126)";
contexte.textAlign = "center";      // "left", "center", "right"
contexte.textBaseline = "middle";   // "top", "middle", "bottom"
contexte.fillText("Bonjour !", CENTRE, MILIEU);
```

### Charger et afficher des images

**Créer un objet Image** :
```javascript
const imgJoueur = new Image();
imgJoueur.src = "assets/images/joueur.svg";

const imgLuciole = new Image();
imgLuciole.src = "assets/images/luciole.svg";
```

**Afficher l'image** :
```javascript
contexte.drawImage(image, x, y);  // Affiche à la taille originale

contexte.drawImage(image, x, y, largeur, hauteur);  // Affiche avec redimensionnement
```

**Exemple du jeu** :
```javascript
function dessinerJoueur() {
    contexte.drawImage(imgJoueur, joueur.x, joueur.y);
}

function dessinerLucioles() {
    for (let uneLuciole of lucioles) {
        contexte.drawImage(imgLuciole, uneLuciole.x, uneLuciole.y);
    }
}
```

### Ordre des calques visuels
L'ordre du dessin détermine l'affichage (le dernier dessiné est devant) :
```javascript
function boucleJeu() {
    effacerCanvas();
    dessinerFond();      // Arrière-plan
    dessinerLucioles();  // Objets
    dessinerJoueur();    // Devant
}
```

---

## Événements et interactivité

### Événement de clic (souris)
```javascript
canvas.addEventListener("click", gererClic);

function gererClic(evt) {
    let x = evt.offsetX;  // Position X du clic
    let y = evt.offsetY;  // Position Y du clic
    
    console.log(`Clic à : ${x}, ${y}`);
}
```

### Vérifier si un clic est dans une zone
```javascript
function gererClic(evt) {
    let x = evt.offsetX;
    let y = evt.offsetY;
    
    // Vérifier si le clic est sur le bouton JOUER
    // Bouton : x entre 350-450, y entre 350-410
    if (x > 350 && x < 450 && y > 350 && y < 410) {
        console.log("Bouton JOUER cliqué !");
        etatJeu = "partie";
    }
}
```

### Événements du clavier
```javascript
document.addEventListener("keydown", gererClavier);  // Touche enfoncée
document.addEventListener("keyup", gererClavier);    // Touche relâchée

function gererClavier(evt) {
    console.log(`Touche : ${evt.key}, Type : ${evt.type}`);
    
    // Déterminer la touche
    if (evt.key === " ") {
        console.log("Barre d'espacement");
    }
    if (evt.key === "ArrowUp") {
        console.log("Flèche haut");
    }
}
```

### Gérer le déplacement du joueur
Utiliser un objet pour suivre quelles touches sont enfoncées :
```javascript
const touchesEnfoncees = {};

function gererClavier(evt) {
    if (evt.type === "keydown") {
        touchesEnfoncees[evt.key.toLowerCase()] = true;
    }
    if (evt.type === "keyup") {
        touchesEnfoncees[evt.key.toLowerCase()] = false;
    }
}

function deplacerJoueur() {
    if (touchesEnfoncees.a || touchesEnfoncees.arrowleft) {
        joueur.x -= VITESSE;  // Déplacer vers la gauche
    }
    if (touchesEnfoncees.d || touchesEnfoncees.arrowright) {
        joueur.x += VITESSE;  // Déplacer vers la droite
    }
    if (touchesEnfoncees.w || touchesEnfoncees.arrowup) {
        joueur.y -= VITESSE;  // Déplacer vers le haut
    }
    if (touchesEnfoncees.s || touchesEnfoncees.arrowdown) {
        joueur.y += VITESSE;  // Déplacer vers le bas
    }
    
    // Limiter le déplacement pour ne pas sortir du canvas
    joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - LARGEUR_JOUEUR));
    joueur.y = Math.max(0, Math.min(joueur.y, HAUTEUR_CANVAS - HAUTEUR_JOUEUR));
}
```

### Gestion de l'audio
```javascript
// Créer un objet Audio
const sonIntro = new Audio();
sonIntro.src = "assets/sons/foret-intro.wav";
sonIntro.loop = true;  // Faire jouer en boucle

// Ou plus court
const sonCapturerLuciole = new Audio("assets/sons/capturer-luciole.wav");

// Jouer le son
sonIntro.play();

// Arrêter le son
function arreterSon(son) {
    son.currentTime = 0;  // Rembobiner au début
    son.pause();          // Mettre en pause
}

// Rejouer un son (remettre à 0 puis jouer)
sonCapturerLuciole.currentTime = 0;
sonCapturerLuciole.play();
```

---

## Minuteries et boucle de jeu

### `setInterval()` - Répéter un code à intervalle régulier
Exécute une fonction à chaque intervalle de temps (en millisecondes) :
```javascript
// Exécuter une fonction chaque 1000ms (1 seconde)
setInterval(maFonction, 1000);

// Exécuter la boucle de jeu 60 fois par seconde (1000/60 ≈ 16.67ms)
setInterval(boucleJeu, 1000 / 60);

// Pour arrêter la minuterie, stocker son ID
let idMinuterie = setInterval(maFonction, 1000);
clearInterval(idMinuterie);  // Arrête la minuterie
```

### `setTimeout()` - Exécuter un code après un délai
Exécute une fonction une seule fois après un délai (en millisecondes) :
```javascript
// Exécuter une fonction après 2 secondes
setTimeout(afficherMessage, 2000);

// Pour arrêter avant qu'elle ne s'exécute
let idDelai = setTimeout(maFonction, 2000);
clearTimeout(idDelai);
```

### Boucle de jeu principale
La boucle de jeu s'exécute à chaque intervalle et gère :
1. La mise à jour de l'état du jeu
2. Le rendu (dessin) sur le Canvas
```javascript
let etatJeu = "intro";  // États possibles : "intro", "partie", "fin"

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

// Démarrer la boucle 60 fois par seconde
window.addEventListener("load", initialiser);

function initialiser() {
    setInterval(boucleJeu, 1000 / 60);
}
```

### États du jeu
Le jeu peut avoir plusieurs états :
```javascript
let etatJeu = "intro";  // Écran de titre

// Au clic sur le bouton JOUER
etatJeu = "partie";     // Jeu en cours

// Quand toutes les lucioles sont capturées
etatJeu = "fin";        // Écran de résultats
```

---

## Gestion des ressources

### Chargement au démarrage
Utiliser `window.addEventListener("load", ...)` pour s'assurer que toutes les ressources (images, sons) sont chargées avant de commencer :

```javascript
window.addEventListener("load", initialiser);

function initialiser() {
    // Maintenant les images et sons sont chargés
    canvas.addEventListener("click", gererClic);
    document.addEventListener("keydown", gererClavier);
    setInterval(boucleJeu, 1000 / 60);
}
```

### Images
```javascript
// Créer et charger une image
const imgFond = new Image();
imgFond.src = "assets/images/foret-nuit.jpg";

// L'utiliser dans le Canvas
contexte.drawImage(imgFond, 0, 0, LARGEUR_CANVAS, HAUTEUR_CANVAS);
```

### Sons
```javascript
// Créer et charger un son
const sonIntro = new Audio();
sonIntro.src = "assets/sons/foret-intro.wav";
sonIntro.loop = true;  // Faire jouer en boucle

// Ou plus court
const sonCapture = new Audio("assets/sons/capturer-luciole.wav");

// Lancer le son
sonIntro.play();
```

---

## Concepts appliqués au jeu

### Animation de titre
Le titre se déplace de gauche à droite jusqu'à atteindre le centre :

```javascript
let positionTitre = -300;  // Commence hors de l'écran

function animerTitre() {
    contexte.font = "60px 'Bigelow Rules'";
    contexte.fillStyle = "rgb(193, 157, 49)";
    contexte.textAlign = "center";
    contexte.fillText("Le jardin des lucioles", positionTitre, MILIEU);
    
    // Si pas encore au centre, continuer à bouger
    if (positionTitre < CENTRE) {
        positionTitre += 5;  // Augmenter sa position chaque frame
    }
    else {
        // Une fois arrivée, afficher le bouton
        dessinerBouton(CENTRE - 50, HAUTEUR_CANVAS - 150, 100, 60, 
                       "rgb(193, 157, 49)", "#2e2e2e", "JOUER");
    }
}
```

### Animation du personnage (écran d'intro)
Le personnage se déplace en contour du Canvas :

```javascript
let joueurAnimationIntro = {
    x: 0,
    y: 0,
    dir: "droite"  // Direction : droite, bas, gauche, haut
};

function animerPersonnage() {
    contexte.drawImage(imgJoueur, joueurAnimationIntro.x, joueurAnimationIntro.y);
    // Utiliser les dimensions réelles de l'image chargée
    joueurAnimationIntro.largeur = imgJoueur.width;
    joueurAnimationIntro.hauteur = imgJoueur.height;
    
    // Déplacer selon la direction
    if (joueurAnimationIntro.dir === "droite") {
        if (joueurAnimationIntro.x < LARGEUR_CANVAS - joueurAnimationIntro.largeur) {
            joueurAnimationIntro.x += 2;
        }
        else {
            joueurAnimationIntro.dir = "bas";  // Changer de direction
        }
    }
    // Les autres côtés utilisent aussi joueurAnimationIntro.largeur et
    // joueurAnimationIntro.hauteur pour ne pas dépasser le Canvas.
    // ... autres directions ...
}
```

### Générer des lucioles à positions aléatoires
```javascript
const NB_LUCIOLES = 15;
let lucioles = [];

function initialiserPartieJeu() {
    joueur.largeur = imgJoueur.width;
    joueur.hauteur = imgJoueur.height;
    joueur.x = CENTRE - joueur.largeur / 2;
    joueur.y = MILIEU - joueur.hauteur / 2;

    // Générer NB_LUCIOLES lucioles à des positions aléatoires
    while (lucioles.length < NB_LUCIOLES) {
        let uneLuciole = {
            largeur: imgLuciole.width,
            hauteur: imgLuciole.height
        };
        uneLuciole.x = Math.floor(Math.random() * (LARGEUR_CANVAS - uneLuciole.largeur));
        uneLuciole.y = Math.floor(Math.random() * (HAUTEUR_CANVAS - uneLuciole.hauteur));
        
        // S'assurer qu'elle ne commence pas en collision avec le joueur
        if (sontEnCollision(joueur, uneLuciole) === false) {
            lucioles.push(uneLuciole);
        }
    }
}
```

### Hasard et génération aléatoire
```javascript
// Math.random() retourne un nombre décimal entre 0 (inclus) et 1 (exclus)
let nombreAleatoire = Math.random();  // Ex: 0.42357...

// Math.floor() arrondit vers le bas (retire la partie décimale)
let nombre = Math.floor(5.7);  // 5

// Générer un nombre entier aléatoire de 0 à 799
let x = Math.floor(Math.random() * LARGEUR_CANVAS);  // 0 à 799

// Générer un nombre entier aléatoire entre min et max
function aleatoireEntre(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

### Détection de collision
Deux objets rectangulaires se chevauchent si :
- La droite de obj1 dépasse la gauche de obj2 **ET**
- La gauche de obj1 est avant la droite de obj2 **ET**
- Le bas de obj1 dépasse le haut de obj2 **ET**
- Le haut de obj1 est avant le bas de obj2

```javascript
function sontEnCollision(obj1, obj2) {
    let obj1G = obj1.x;
    let obj1D = obj1.x + obj1.largeur;
    let obj1H = obj1.y;
    let obj1B = obj1.y + obj1.hauteur;
    
    let obj2G = obj2.x;
    let obj2D = obj2.x + obj2.largeur;
    let obj2H = obj2.y;
    let obj2B = obj2.y + obj2.hauteur;
    
    if (obj1D > obj2G && obj1G < obj2D && obj1B > obj2H && obj1H < obj2B) {
        return true;  // Collision
    }
    else {
        return false; // Pas de collision
    }
}

// Utilisation
if (sontEnCollision(joueur, uneLuciole)) {
    console.log("Le joueur a touché une luciole !");
}
```

### Capturer des lucioles
Vérifier la collision pour chaque luciole et créer un nouveau tableau sans celles capturées :

```javascript
function attraperLuciole() {
    let luciolesRestantes = [];
    
    for (let uneLuciole of lucioles) {
        if (sontEnCollision(joueur, uneLuciole) === true) {
            // Jouer le son de capture
            sonCapturerLuciole.currentTime = 0;
            sonCapturerLuciole.play();
            // La luciole est capturée (n'est pas ajoutée)
        }
        else {
            // La luciole survit, l'ajouter à la nouvelle liste
            luciolesRestantes.push(uneLuciole);
        }
    }
    
    // Remplacer le tableau
    lucioles = luciolesRestantes;
    
    // Vérifier si la partie est terminée
    if (lucioles.length === 0) {
        etatJeu = "fin";
    }
}
```

### Afficher l'écran de fin
```javascript
function dessinerFin() {
    effacerCanvas();
    
    // Boîte de résultats
    contexte.fillStyle = "#c3c3c3";
    contexte.fillRect(100, 100, LARGEUR_CANVAS - 200, HAUTEUR_CANVAS - 200);
    
    // Afficher le score
    let score = NB_LUCIOLES - lucioles.length;  // Lucioles capturées
    contexte.fillStyle = "black";
    contexte.fillText(`Score : ${score}`, CENTRE, MILIEU);
    
    // Bouton Rejouer
    dessinerBouton(CENTRE - 75, MILIEU + 40, 150, 60, 
                   "#090", "white", "Rejouer");
}

function gererClic(evt) {
    // ... code précédent ...
    
    // Détecter le clic du bouton "Rejouer" dans l'écran de fin
    if (etatJeu === "fin" && x > CENTRE - 75 && x < CENTRE + 75 &&
        y > MILIEU + 40 && y < MILIEU + 100) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }
}
```

### Restriction de déplacement au Canvas
Utiliser `Math.max()` et `Math.min()` pour s'assurer que le joueur ne sort pas de l'écran :

```javascript
function deplacerJoueur() {
    // Déplacement...
    joueur.x -= VITESSE;  // ou +=, ou y...
    
    // Limiter à l'intérieur du canvas
    joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - joueur.largeur));
    joueur.y = Math.max(0, Math.min(joueur.y, HAUTEUR_CANVAS - joueur.hauteur));
    
    // math.max(0, x) → au minimum 0
    // math.min(x, max) → au maximum max
}
```

## Séance 28, boutons, internationalisation et dimensions des images

#### Représenter un bouton par un objet
Un bouton dessiné dans le Canvas est une zone rectangulaire. Pour pouvoir vérifier plus tard si un clic se trouve dans cette zone, la fonction qui dessine le bouton retourne aussi un objet contenant sa position et ses dimensions :

```javascript
function dessinerBouton(x, y, largeur, hauteur, couleurFond, couleurTexte, texte) {
    contexte.fillStyle = couleurFond;
    contexte.fillRect(x, y, largeur, hauteur);

    contexte.fillStyle = couleurTexte;
    contexte.fillText(texte, x + largeur / 2, y + hauteur / 2);

    // Retourner les coordonnées et les dimensions de la zone cliquable
    return { x, y, largeur, hauteur };
}
```

Le résultat est un objet comme `{ x: 350, y: 350, largeur: 100, hauteur: 60 }`. On peut le garder dans une variable pour le réutiliser lors du clic :

```javascript
let btnJouer;

function dessinerIntro() {
    // ...
    btnJouer = dessinerBouton(
        CENTRE - 50, HAUTEUR_CANVAS - 150, 100, 60,
        "gold", "black", "JOUER"
    );
}
```

Une fonction générique reçoit l'événement de clic et l'objet du bouton. Elle compare les coordonnées du clic (`offsetX`, `offsetY`) aux limites du rectangle :

```javascript
function estSurBouton(pointeur, bouton) {
    if (!bouton) {
        return false;
    }

    let x = pointeur.offsetX;
    let y = pointeur.offsetY;

    return x > bouton.x
        && x < bouton.x + bouton.largeur
        && y > bouton.y
        && y < bouton.y + bouton.hauteur;
}

function gererClic(evt) {
    if (etatJeu === "intro" && estSurBouton(evt, btnJouer)) {
        etatJeu = "partie";
        initialiserPartieJeu();
    }
}
```

Cette approche évite de répéter les calculs des limites pour chaque bouton. La même fonction `estSurBouton` peut vérifier le bouton **JOUER**, **REJOUER** ou un bouton de langue : on lui passe simplement l'objet correspondant. Dans cet exemple, les comparaisons strictes (`>` et `<`) excluent exactement le bord du rectangle.

#### Séparer les textes de l'interface pour changer de langue
L'internationalisation (souvent abrégée **i18n**) consiste ici à regrouper les textes de l'interface par langue, au lieu de les écrire directement à chaque endroit où ils sont affichés :

```javascript
let langue = "fr";

const textes = {
    fr: {
        titre: "Le jardin des lucioles",
        boutonJouer: "JOUER",
        boutonRejouer: "Rejouer",
        score: "Décompte",
        luciolesRestantes: "Lucioles restantes"
    },
    en: {
        titre: "The Firefly Garden",
        boutonJouer: "PLAY",
        boutonRejouer: "Play Again",
        score: "Score",
        luciolesRestantes: "Remaining Fireflies"
    },
    cr: {
        titre: "Kwâhkwâhkocês-mîkiwâhp",
        boutonJouer: "MÊTÂTÂ",
        boutonRejouer: "Mêtâtâ êkwa",
        score: "Wâhyaw",
        luciolesRestantes: "Kwâhkwâhkocêsak iskwa"
    }
};
```

On récupère ensuite le texte voulu avec la langue sélectionnée et le nom de la propriété :

```javascript
contexte.fillText(textes[langue].titre, CENTRE, MILIEU);
btnJouer = dessinerBouton(
    CENTRE - 50, HAUTEUR_CANVAS - 150, 100, 60,
    "gold", "black", textes[langue].boutonJouer
);
```

La première paire de crochets sélectionne une langue (`textes["fr"]` ou `textes["en"]`); le point suivant sélectionne un texte précis dans cette langue. Ainsi, les fonctions qui dessinent l'interface restent les mêmes : en changeant `langue`, elles affichent les valeurs de l'autre ensemble de textes. C'est une application pratique des objets comme regroupements de données et de la syntaxe des crochets pour accéder à une propriété dont le nom varie.

Les clics sur les boutons de langue changent cette variable :

```javascript
if (etatJeu === "intro" && estSurBouton(evt, btnFr)) {
    langue = "fr";
}
if (etatJeu === "intro" && estSurBouton(evt, btnEn)) {
    langue = "en";
}
if (etatJeu === "intro" && estSurBouton(evt, btnCr)) {
    langue = "cr";
}
```

#### Utiliser le ternaire pour signaler la langue active
On peut donner une couleur différente au bouton de la langue choisie. Pour chaque bouton, il faut choisir entre deux couleurs. C'est un cas adapté à l'opérateur ternaire, qui **produit** la couleur à utiliser :

```javascript
const couleurInactive = "#5d5d5d";
const couleurActive = "#ddc212";

let couleurFr = langue === "fr" ? couleurActive : couleurInactive;
let couleurEn = langue === "en" ? couleurActive : couleurInactive;
let couleurCr = langue === "cr" ? couleurActive : couleurInactive;
```

La lecture est : « si `langue === "fr"` est vrai, `couleurFr` reçoit `couleurActive`; sinon, elle reçoit `couleurInactive` ». Le ternaire peut aussi être passé directement comme argument :

```javascript
btnFr = dessinerBouton(
    LARGEUR_CANVAS - 150, HAUTEUR_CANVAS - 50, 40, 40,
    langue === "fr" ? couleurActive : couleurInactive,
    "white",
    "FR"
);
btnEn = dessinerBouton(
    LARGEUR_CANVAS - 100, HAUTEUR_CANVAS - 50, 40, 40,
    langue === "en" ? couleurActive : couleurInactive,
    "white",
    "EN"
);
btnCr = dessinerBouton(
    LARGEUR_CANVAS - 50, HAUTEUR_CANVAS - 50, 40, 40,
    langue === "cr" ? couleurActive : couleurInactive,
    "white",
    "CR"
);
```

Ce qui se trouve avant `?` est le test; les expressions entre `?` et `:` donnent les deux valeurs possibles. Le résultat est une seule valeur, ici une couleur, que JavaScript transmet à `dessinerBouton`. Chaque bouton compare `langue` à son propre code : un seul bouton reçoit donc la couleur active.

#### Utiliser les dimensions réelles des images
Une image chargée possède les propriétés `width` et `height`, qui donnent sa largeur et sa hauteur intrinsèques en pixels. Comme l'initialisation du jeu se fait après le chargement de la fenêtre, ces dimensions sont disponibles dans le jeu :

```javascript
joueur.largeur = imgJoueur.width;
joueur.hauteur = imgJoueur.height;

let uneLuciole = {
    largeur: imgLuciole.width,
    hauteur: imgLuciole.height
};
```

On réutilise ces valeurs pour placer et déplacer les objets correctement :

```javascript
joueur.x = CENTRE - joueur.largeur / 2;
joueur.y = MILIEU - joueur.hauteur / 2;

uneLuciole.x = Math.floor(
    Math.random() * (LARGEUR_CANVAS - uneLuciole.largeur)
);
uneLuciole.y = Math.floor(
    Math.random() * (HAUTEUR_CANVAS - uneLuciole.hauteur)
);

joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - joueur.largeur));
joueur.y = Math.max(0, Math.min(joueur.y, HAUTEUR_CANVAS - joueur.hauteur));
```

La même idée s'applique à l'animation du personnage d'introduction. Utiliser les dimensions de l'image évite de répéter des tailles fixées à la main dans le code. Si le fichier image est remplacé par une autre version de taille différente, le positionnement, les limites de déplacement et les collisions peuvent continuer d'utiliser ses dimensions réelles. Il faut toutefois attendre que l'image soit chargée avant de lire ses dimensions.

---

## Résumé des méthodes et propriétés essentielles

### Canvas
- `canvas.width` : Largeur du canvas
- `canvas.height` : Hauteur du canvas
- `canvas.getContext("2d")` : Obtenir le contexte de dessin 2D

### Contexte 2D
- `clearRect(x, y, w, h)` : Effacer une zone
- `fillRect(x, y, w, h)` : Dessiner un rectangle rempli
- `fillText(texte, x, y)` : Afficher du texte
- `drawImage(img, x, y)` : Afficher une image
- `fillStyle` : Définir la couleur de remplissage
- `font` : Définir la police de texte
- `textAlign` : Alignement du texte (left, center, right)

### Événements
- `addEventListener(type, fonction)` : Ajouter un écouteur d'événement
- Événements souris : `click`, `dblclick`
- Événements clavier : `keydown`, `keyup`
- Propriétés : `evt.offsetX`, `evt.offsetY`, `evt.key`, `evt.type`

### Objets Audio et Image
- `new Audio(source)` : Créer un son
- `new Image()` : Créer une image
- `son.play()` : Jouer un son
- `son.pause()` : Mettre en pause
- `son.currentTime` : Position actuelle (en secondes)
- `son.loop` : Faire jouer en boucle

### Objets Math
- `Math.random()` : Nombre aléatoire entre 0 et 1
- `Math.floor(n)` : Arrondir vers le bas
- `Math.max(a, b)` : Retourner le maximum
- `Math.min(a, b)` : Retourner le minimum

### Tableaux
- `array.length` : Nombre d'éléments
- `array.push(element)` : Ajouter à la fin
- Accès : `array[0]`, `array[i]`

### Minuteries
- `setInterval(fonction, ms)` : Répéter
- `setTimeout(fonction, ms)` : Une seule fois
- `clearInterval(id)` : Arrêter la répétition
- `clearTimeout(id)` : Annuler le délai

---

## Bonnes pratiques de programmation

1. **Nomenclature claire** : Utiliser des noms de variables et de fonctions descriptifs
   ```javascript
   let positionJoueurX = 100;      // Bon
   let x = 100;                     // Moins clair
   ```

2. **Constantes** : Utiliser `const` pour les valeurs qui ne changent pas
   ```javascript
   const LARGEUR_CANVAS = 800;
   const NB_LUCIOLES = 15;
   ```

3. **Commentaires pertinents** : Expliquer le "pourquoi", pas le "quoi"
   ```javascript
   // Bon : explique la raison
   // Limiter le déplacement pour ne pas sortir du canvas
   joueur.x = Math.max(0, Math.min(joueur.x, LARGEUR_CANVAS - LARGEUR_JOUEUR));
   
   // Moins utile : c'est ce que le code fait évidemment
   joueur.x += VITESSE;  // Ajouter 5 à x
   ```

4. **Modularité** : Diviser le code en petites fonctions avec une responsabilité
   ```javascript
   // Chaque fonction fait une chose
   function dessinerJoueur() { ... }
   function deplacerJoueur() { ... }
   function attraperLuciole() { ... }
   ```

5. **Console.log() pour déboguer** : Afficher des valeurs pour comprendre le code
   ```javascript
   console.log("Variable 'joueur' : ", joueur);
   console.log("Nombre de lucioles : ", lucioles.length);
   ```

6. **Tester les limites** : Vérifier les cas limites
   - Qu'arrive-t-il si le joueur sort de l'écran ?
   - Qu'arrive-t-il s'il n'y a plus de lucioles ?
   - Qu'arrive-t-il si deux objets se chevauchent exactement ?

