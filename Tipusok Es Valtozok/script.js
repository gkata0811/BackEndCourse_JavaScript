console.log("Változók");

/*
    Primitivek:
        - string - szöveg
        - number - szám
            NaN - Not a Number
        - boolean - logikai
        - undefined - nem definiált
         ( még a Symbol, és a Bigint is, viszont ezeket nem tanuljuk )
        - null:
            null értéket veheti fel, sajnos a Javascript egyik gyerekbetegségének köszönhetően
            a "typeof" object-ként értelmezi, ami ugye egy összetett típus

    Összetettek:
        - Array - Tömb
        - Object 

    "typeof" - operátor: Segítéségvel egy adat, vagy változó típusáét tudjuk lekérdezni
*/

// Szám


let n = 10;   // number
let n1 = 3.5; // number

// Szöveg

let s1 = "Ez 'egy' Szöveg"; 
let s2 = 'Ez is "egy" szöveg';

// BackTick string vagy TemplateString
// - Több soros, és behelyettesíthető

let s3 = `
    <div>
        <span style="backround-image: url('img/bg.png')">${s2}</span>
    </div>
`;

let igaz = true;
let hamis = false;

let valtozo;

/*
    Állandók
    a const kulcsszóval definiáljuk, és definíció után nem változtahatjuk meg az értékét
*/

const szam = 123;
// szam = 235; // hiba, nem lehet új értéket hozzárendelni

/*
    () - Kerek
    [] - Szögletes
    {} - Kapcsos
*/

/*
    Változó nevének definiálására vonatkozó szabályok.

        - nem kezdődhet számmal, de tartalmazhat
        - nem tartalmazhat speciális karaktereket, kivéve a "_" és a "$" jeleket, és kezdődhet is velük
        - a változó nevének egyedinek kell elennie 
        - a javascript érzékeny a ki s és nagybetűkre ezért a user és User két külön változó
        - egy változó neve nem lehet a Javascript számára lefoglalat kulcsszó, mint például a let, cont, for, if, while, class... stb

        Íratlan szabályok (amelyeket nem kötelező betartani de érdemes)
            - camelCase: a változó nevét kisbetűvel kezdjük, és összetett szavak esetén minden újabb szó nagybetűvel kezdődik
            - Nem használunk ékezetet változó nevek esetén: Hogy elkerüljük az eltérő karakterkódolásból eredő hibákat. 
            (Miszerint speciális karakterek jelennének meg az ékezetek helyén)
            - egy változó nevének beszédesnek kell lennie

*/

/*
    A Javascript a nem típusos programozási nyelvek közé tartozik
    
        - nincs változó típus nélkül
        - a változó típusát a benne levő érték határozza meg
*/

let a = Number(prompt('Add meg "A" értékét'));
let b = 2  //Number(prompt('Add meg "B" értékét'));

//a = Number(a);
//b = Number(b);

let osszeg = a + b;

console.log (`${a} + ${b} = ${osszeg}`);

/*
    Összetett típusok:

    - Array: Tömb - sorszámozott típus
*/
//             0  1   2   3  4
let szamok = [23, 4, 56, 78, 9];

console.log( 
    szamok[2] 
);

/*
    Object
*/

let nev = "Teszt Elek";
let email = "elek@email.hu";
let eletkor = 30;

let ember = {
    nev: "Teszt Elek",
    email: "elek@email.hu",
    eletkor: 30
};

/*
    Adatok kiolvasása object-ből
*/

//olvassuk ki az "ember" email címét

console.log(
    ember.email
);

console.log(
    ember["email"]
);

let key = "eletkor";

console.log(
    ember[key]
);