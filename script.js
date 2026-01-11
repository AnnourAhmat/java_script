//Créez une fonction qui prend deux nombres en paramètres et retourne leur somme.
function somme_de_deux_nombre(nbre1,nbre2){
return nbre1 + nbre2
}

console.log(somme_de_deux_nombre(3,5))

//Créez une fonction qui prend deux nombres en paramètres et retourne leur produit.
function produit_de_deux_nombre(nbre1,nbre2) {
    return nbre1 * nbre2
}

//console.log(produit_de_deux_nombre(4,4))

// fonction qui 

function bonjour(nom) {
    return "bonjour "+ nom
}

console.log(bonjour('Ahmat'))

// verification d'age 
 
var age = parseFloat(prompt("saisir un age quelconque"))
if (age>= 18) {
    alert("Majeur")
} else {
    alert("Mineur")
}

// Condition if / else – Nombre positif ou négatif

var nombre = parseFloat(prompt("saisir un nombre quelconque"))
if (nombre>0) {
    alert("positif")
    
} else if(nombre<0){
    alert("negatif")

} else{
    alert("Nill ou 0")
}

// Structure switch – Jour de la semaine

var num = parseFloat(prompt("saisir un nombre de 1 à 7"))
switch (num) {
    case 1:
        alert("lundi")
        break;
     case 2:
        alert("Mardi")
        break;

     case 3:
        alert("Mercredi")
        break;

     case 4:
        alert("jeudi")
        break;

     case 5:
        alert("vendredi")
        break;

     case 6:
        alert("samedi")
        break;

     case 7:
        alert("dimanche")
        break;
    default:
        alert("Ne fais partis du jour de la semaine")
        break;
}

// Structure switch – Appréciation scolaire

var note = (prompt("saisir une appreciation"))
switch (note) {
    case "A":
        alert("excellent")
        break;

    case "B":
        alert("bien")
        break;
 
    case "C":
        alert("passable")
        break;

    case "D":
        alert("insuffisant")
        break;

    default:
        alert("une note mediocre")
        break;
}

// les mois

var mois = parseFloat(prompt("saisir un nombre de 1 à 4"))
switch (mois) {
    case 1:
        alert(janvier)
        break;

    case 2:
        alert(fevrier)
        break;

    case 3:
        alert(mars)
        break;

    case 4:
        alert(avril)
        break;
    default:
        alert("le mois ne fait pas partis")
        break;
}

// // Boucle for – Nombres pairs

for (let i = 0; i <=10; i++){
    if(i % 2 === 0){
        console.log(i);
        (i)
    }

}

// // Boucle for – Affichage simple

for (let i = 1; i<=5; i++){
    console.log(i);
    
}

// //Boucle while – Compte à rebours

let i = 5;

while (i>= 1) {
    console.log(i + 'decollage');
    i
    
}

// Boucle while – Comptage croissant

let i = 1;

while (i <= 3) {
  console.log(i);
  
}

