//? 1) Quali sono i tipi primitivi principali in TypeScript?

//* R1) String, Number, Boolean, Null, Undefined, Any, Never etc.

//? 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

//* R2)

const myName: string = "Emiliano"
const myAge: number = 21
const amIStudying: boolean = true

//? 3) Tipizza il parametro della seguente funzione:

//* R3)

const greet = (name: string) => {
  return "Ciao " + name
}

//? 4) Specifica il tipo di ritorno della seguente funzione:

//* R4)

const sum = (a: number, b: number): number => {
  return a + b
}

//? 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

//* R5)

const acceptPrice = (price: number): number => {
  const iva: number = 0.22
  return price * (1 + iva)
}

//? 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

//* R6)

const doubleStringLength = (str1: string, str2: string): number => {
  const concatenatedString: string = str1 + str2
  return concatenatedString.length
}

//? 7) Cos'è un Type Union e come si scrive?

//* R7) Un Type Union permette di definire una variabile che può appartenere a più tipi.
//* Si scrive usando il simbolo | tra i tipi, ad esempio: string | number.

//? 8) Crea una variabile che possa contenere un numero, null o undefined.

//* R8)

const myVariable: number | null | undefined = null

//? 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

//* R9)

type WeekDays =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica"

//? 10) Tipizza il seguente array di numeri nei due modi possibili:

// * R10)

const numbers: number[] = [1, 2, 3]
const numbers2: Array<number> = [1, 2, 3]

//? 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

// * R11)

const Tuple: [string, string, string, number, number] = [
  "Emiliano",
  "Massari",
  "Epicode",
  21,
  2003,
]

//? 12) Qual è la differenza tra type e interface?

//* R12) Un type può essere usato per definire tipi primitivi, unioni, tuple e oggetti, mentre un interface è specificamente per definire la forma di un oggetto.

//? 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

//* R13)

interface Person {
  firstname: string
  lastname: string
  age: number
}

//? 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

//* R14)

interface User {
  email: string
  phone?: string
}

//? 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

//* R15)

type Studente = {
  nome: string
  voto: number
}

const studenti: Studente[] = [
  { nome: "Emiliano", voto: 100 },
  { nome: "Marco", voto: 89 },
  { nome: "Mirko", voto: 89 },
]

//? 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

//* R16)

interface Veicolo {
  marca: string
  modello: string
}

interface Auto extends Veicolo {
  anno: number
  carburante: "benzinza" | "diesel" | "elettrico" | "ibrido"
}

//? 17) Crea un oggetto che implementi l'interfaccia Auto.

// * R17)

const miaAuto: Auto = {
  marca: "Fiat",
  modello: "Panda",
  anno: 2020,
  carburante: "benzinza",
}

//? 18) Cosa sono i Generics in TypeScript?

//* R18) I generics permettono di creare componenti riutilizzabili che possono lavorare con diversi tipi di dati senza doverli specificare esplicitamente.

//? 19) È possibile avere più tipi generici in un'interfaccia?

//* R19) Sì.

//? 20) Crea un'interfaccia generica per una risposta API.

// * R20)

interface ApiResponse<T> {
  success: boolean
  data: T
  error?: string
}
