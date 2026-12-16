/*
    1.
        Írjatok egy NumberType osztályt, mely konstruktora megkapja egy input mező szelektorát, vagy DOM elemét.
        És arra hivatott, hogy kezelni tudjunk általa text mezőket, melyeket számok beolvasására hozunk létre.
        Az osztály a következő funkcionalitásokkal rendelkezzen:

            - set/get value(), mely az értékét állítja, illetve kéri le a mezőnek.
            - a set value(v), csak akkor állítsa be az értéket, ha az tényleg szám.
            - a get value(), pedig NaN értékkel térjen vissza, ha a beviteli mező értéke nem szám.
            - get vlaid(), mely true értékkel tér vissza, ha a beírt érték tényleg szám, false értékkel, ha nem.
*/

class NumberType {
    constructor(input) {
        if (typeof input === "string") {
            this.input = document.querySelector(input);
        } else {
            this.input = input;
        }
    }

    set value(v) {
        if (typeof v === "number" && Number.isFinite(v)) {
            this.input.value = v;
        }
    }

    get value() {
        if (this.input.value.trim() === "") {
            return NaN;
        }

        let ertek = Number(this.input.value);

        if (Number.isFinite(ertek)) {
            return ertek;
        } else {
            return NaN;
        }
    }

    get vlaid() {
        return !isNaN(this.value);
    }

    get valid() {
        return this.vlaid;
    }
}


/*
    2.
        Ebben a HTML tag-ben, Javascript segítségével, hozz létre dinamikusan egy beviteli input mezőt,
        és mellé egy "Bekér" felíratú gombot.

            - A Bekér gombra kattintva, olvasd be a beviteli mezőbe írt értéket,
              és tárold el egy n nevezetű változóba.
            - Teszteld le, hogy n érték, szám-e.
            - Ha n értéke szám, akkor egy alert ablakba írjuk ki az első n db. páratlan szám összegét.
            - Ha n értéke nem szám, akkor ugyancsak egy alert ablakban,
              értesítsük a felhasználót, hogy helytelen adatot írt be.

        Figyelem: A megoldáshoz használd az 1. feladatban megírt NumberType osztályt.
        Ha a NumberType osztályt nem sikerült megcsinálnod, akkor is próbáld meg megoldani a feladatot.
        Nyilván így valamivel kevesebb pontot fog érni a feladat.
*/

let feladatok = document.querySelectorAll(".task .qtext");

let input = document.createElement("input");
input.type = "text";

let gomb = document.createElement("button");
gomb.textContent = "Bekér";

feladatok[1].appendChild(input);
feladatok[1].appendChild(gomb);

let szamInput = new NumberType(input);

gomb.addEventListener("click", function () {
    let n = szamInput.value;

    if (szamInput.vlaid && Number.isInteger(n) && n >= 0) {
        let osszeg = 0;

        for (let i = 0; i < n; i++) {
            osszeg += 2 * i + 1;
        }

        alert("Az első " + n + " páratlan szám összege: " + osszeg);
    } else {
        alert("Helytelen adatot írtál be.");
    }
});


/*
    3.
        Adott az alábbi String.
*/

let szoveg = "Botond talált 5 cukorkát, és volt 30 lufija. 2 darab cukorkát és 12 lufit adott Sárának. Így neki 3 cukorkája, és 17 lufija maradt.";


/*
        a.) Reguláris kifejezés segítségével szedjük ki csak a 2 jegyű számokat
            a szövegből, és tároljuk el egy tömbbe.
*/

let szamok = szoveg.match(/\b\d{2}\b/g).map(Number);


/*
        b.) Konzolban mutassátok meg, hogy hány kétjegyű számot talált
            a reguláris kifejezés.
*/

console.log("A kétjegyű számok darabszáma: " + szamok.length);


/*
        c.) Konzolba jelenítsétek meg az a.) pontban létrehozott tömb
            legkisebb értékét.
*/

let minimum = Math.min(...szamok);

console.log("A legkisebb kétjegyű szám: " + minimum);


/*
        d.) A "szoveg" változóban szereplő mondatokat jelenítsétek meg
            külön-külön "p" tagekben a HTML oldalon.
*/

let mondatok = szoveg.split(".");

for (let i = 0; i < mondatok.length; i++) {
    if (mondatok[i].trim() !== "") {
        let p = document.createElement("p");

        p.textContent = mondatok[i].trim() + ".";

        feladatok[2].appendChild(p);
    }
}


/*
    4.
        Írj programot, mely kiszámolja, hogy hány nap telt el 2025 november 20.-a óta.
        Majd az eredményt jelenítsétek meg a HTML oldalon,
        egy dinamikusan létrehozott span tagben.
        Ennek a span tagnek állítsatok piros színt és világos piros háttérszínt.
*/

let kezdoDatum = Date.UTC(2025, 10, 20);

let maiDatum = new Date();

let maiNap = Date.UTC(
    maiDatum.getFullYear(),
    maiDatum.getMonth(),
    maiDatum.getDate()
);

let kulonbseg = maiNap - kezdoDatum;

let napok = Math.floor(kulonbseg / (1000 * 60 * 60 * 24));

let span = document.createElement("span");

span.textContent = "2025. november 20. óta eltelt napok száma: " + napok;

span.style.color = "red";
span.style.backgroundColor = "lightpink";

feladatok[3].appendChild(span);


/*
    5.
        Küldj kérést a https://jsonplaceholder.typicode.com/todos erőforrásra,
        majd listázd ki csak azokat a tennivalókat,
        amelyek még nincsenek befejezve.
        (Az eredményt mutassátok meg a HTML oldalon is.)
*/

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("Sikertelen adatlekérés!");
        }

        return response.json();
    })
    .then(function (adatok) {
        let tennivalok = adatok.filter(function (elem) {
            return elem.completed === false;
        });

        console.log(tennivalok);

        let lista = document.createElement("ul");

        for (let i = 0; i < tennivalok.length; i++) {
            let li = document.createElement("li");

            li.textContent = tennivalok[i].title;

            lista.appendChild(li);
        }

        feladatok[4].appendChild(lista);
    })
    .catch(function (hiba) {
        console.log(hiba);

        let p = document.createElement("p");
        p.textContent = "Hiba történt az adatok lekérése során!";

        feladatok[4].appendChild(p);
    });


/*
    6.
        Adott az alábbi jelszó mező, és a mellette levő szem ikon.

        Feladat, hogy "okosítsuk fel" a jelszó mező melletti szem ikont.
        Ha rákattintunk, a következő műveleteket hajtsa végre:

            - A password-validation id-val rendelkező HTML tag-hez,
              adja hozzá a show-password css osztályt.
            - Ha még egyszer rákattintunk, vegye le.
              (Tehát kattintásra kapcsolgatjuk ezt a css-t a fenti elemen.)
            - Ha az első pontban említett password-validation elemen
              aktív a show-password css osztály,
              akkor a jelszó legyen olvasható, különben nem.

        Összegezve: Ha rákattintunk a szem ikonra, legyen olvasható a jelszó
        a jelszó mezőben. Ha még egyszer rákattintunk,
        akkor újra pöttyök jelenjenek meg.
*/

let passwordValidation = document.querySelector("#password-validation");
let password = document.querySelector("#password");
let passwordEye = document.querySelector(".passwordeye");

passwordEye.addEventListener("click", function () {
    passwordValidation.classList.toggle("show-password");

    if (passwordValidation.classList.contains("show-password")) {
        password.type = "text";
    } else {
        password.type = "password";
    }
});