//? 1) Quali sono i tipi primitivi principali in TypeScript?
//* R1) String, Number, Boolean, Null, Undefined, Any, Never etc.
//? 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
//* R2)
var myName = "Emiliano";
var myAge = 21;
var amIStudying = true;
//? 3) Tipizza il parametro della seguente funzione:
//* R3)
var greet = function (name) {
    return "Ciao " + name;
};
//? 4) Specifica il tipo di ritorno della seguente funzione:
//* R4)
var sum = function (a, b) {
    return a + b;
};
//? 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
//* R5)
var acceptPrice = function (price) {
    var iva = 0.22;
    return price * (1 + iva);
};
//? 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
//* R6)
var doubleStringLength = function (str1, str2) {
    var concatenatedString = str1 + str2;
    return concatenatedString.length;
};
//? 7) Cos'è un Type Union e come si scrive?
//* R7) Un Type Union permette di definire una variabile che può appartenere a più tipi.
//* Si scrive usando il simbolo | tra i tipi, ad esempio: string | number.
//? 8) Crea una variabile che possa contenere un numero, null o undefined.
//* R8)
var myVariable = null;
//? 10) Tipizza il seguente array di numeri nei due modi possibili:
// * R10)
var numbers = [1, 2, 3];
var numbers2 = [1, 2, 3];
//? 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
// * R11)
var Tuple = [
    "Emiliano",
    "Massari",
    "Epicode",
    21,
    2003,
];
var studenti = [
    { nome: "Emiliano", voto: 100 },
    { nome: "Marco", voto: 89 },
    { nome: "Mirko", voto: 89 },
];
//? 17) Crea un oggetto che implementi l'interfaccia Auto.
// * R17)
var miaAuto = {
    marca: "Fiat",
    modello: "Panda",
    anno: 2020,
    carburante: "benzinza",
};
