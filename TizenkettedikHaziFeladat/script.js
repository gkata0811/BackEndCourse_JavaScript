
console.log("JavaScript házi feladat");


/*
	1. //-[Cica]-//
	Valósíts meg egy cica osztályt:
    - a következő adatokkal: neve, súlya, és hogy éhes-e (az éhes legyen boolean típusú)
    - Az osztálynak legyen egy eszik metódusa, ami egy float értéket vár (étel mennyisége), 
    és egy boolean-al tér vissza (sikeres volt -e az etetés). Ha a macska éhes, az etetés
    sikeres, és a súlya nőjön az étel mennyiségével. A macska ezután ne legyen éhes. Ha a
    macska nem éhes, az etetés nem sikeres.
    -Az osztálynak legyen egy futkos metódusa, ami nem vár paramétert. A macska
    súlya csökkenjen 0.1-el, és ha nem volt éhes, akkor éhezzen meg.
*/

class Cica {

    constructor(nev, suly, ehes) {

        this.nev = nev;
        this.suly = suly;
        this.ehes = ehes;

    }

    eszik(etelMennyiseg) {

        if (this.ehes === true && etelMennyiseg > 0) {

            this.suly += etelMennyiseg;
            this.ehes = false;

            return true;

        } else {

            return false;

        }

    }

    futkos() {

        this.suly -= 0.1;

        if (this.suly < 0) {
            this.suly = 0;
        }

        if (this.ehes === false) {
            this.ehes = true;
        }

    }

}

let cica1 = new Cica("Cirmi", 4.5, true);

console.log(cica1);

console.log(cica1.eszik(0.2));
console.log(cica1.suly);
console.log(cica1.ehes);

console.log(cica1.eszik(0.3));

cica1.futkos();

console.log(cica1.suly);
console.log(cica1.ehes);

console.log(cica1.eszik(0.3));

console.log(cica1);

let cica2 = new Cica("Morzsi", 3.2, false);

console.log(cica2);

cica2.futkos();

console.log(cica2.ehes);

console.log(cica2.eszik(0.5));

console.log(cica2);



/*
	2. //-[Autó]-//
	Valósítsatok meg egy Autó osztályt
    - Az Auto osztály konstruktorában állítsuk be az autó rendszámát, az üzemanyagtartály méretét literben,
      az autó átlagfogyasztását (Hány litert fogyaszt 100km-en), és azt, hogy az auto eddig hány km-et tett meg.

    - rendelkezzen a egy tankol metódussal, ami paraméterként megkapja, hogy hány litret szeretnénk tankolni.
        - A tankolás sikeres, ha a tartályba belefér még a tankolni kívánt mennyiség
        - A tankolás sikertelen, ha nem fér bele a kívánt mennyiség.
        - A metódus visszatér a tankolás sikerével vagy sikertelenségével, azaz egy logikai típussal.

    - rendelkezzen egy szervíz (szerviz) metódussal, ami lefut előszőr a konstruktorban.
        - Ez a 10 000 km-enkénti kötelező szervízet jelenti.
        - ha megtettünk vele 10 000 km tvolságot, kötelezően szervízelni kell, anékül ne indulhasson el az autó.
          szervíz után természetesen ez a számláló nullázódik.

    - rendekezzen egy száguld (szaguld) metódussal, ami paraméterben megkapja az utazás távolságát km-ben.
        - az üzemanyag fogyjon annyival, amennyi szükséges a megtenni kívánt távolság megtételéhez.
        - a megtett km-ek növekedjen a megtett út hosszával.
        - ha nincs elegendő üzemanyag, az autó ne induljon es térjen vissza "tankolj" üzenettel.
        - ha eljött a kötelező szervíz ideje, az autó ne induljon el és térjen vissza "szerviz" üzenettel.
        - ha sikeresen megtette a távot, térjen vissza "siker" üzenettel.
*/

class Auto {

    constructor(rendszam, tartalyMeret, fogyasztas, megtettKm) {

        this.rendszam = rendszam;
        this.tartalyMeret = tartalyMeret;
        this.fogyasztas = fogyasztas;
        this.megtettKm = megtettKm;

        this.uzemanyag = 0;
        this.szervizKm = 0;

        this.szerviz();

    }


    tankol(liter) {

        if (liter <= 0) {
            return false;
        }

        if (this.uzemanyag + liter <= this.tartalyMeret) {

            this.uzemanyag += liter;

            return true;

        } else {

            return false;

        }

    }


    szerviz() {

        this.szervizKm = 0;

        return "Sikeres szerviz!";

    }


    szaguld(tavolsag) {

        if (tavolsag <= 0) {
            return "Érvénytelen távolság!";
        }

        if (this.szervizKm + tavolsag > 10000) {

            return "szerviz";

        }

        let szuksegesUzemanyag = tavolsag * this.fogyasztas / 100;

        if (this.uzemanyag < szuksegesUzemanyag) {

            return "tankolj";

        }

        this.uzemanyag -= szuksegesUzemanyag;

        this.megtettKm += tavolsag;

        this.szervizKm += tavolsag;

        return "siker";

    }

}

let auto1 = new Auto("ABC-123", 50, 6, 25000);

console.log(auto1);

console.log(auto1.szaguld(100));

console.log(auto1.tankol(40));

console.log(auto1.uzemanyag);

console.log(auto1.szaguld(100));

console.log(auto1.uzemanyag);
console.log(auto1.megtettKm);
console.log(auto1.szervizKm);

console.log(auto1.tankol(50));

console.log(auto1.tankol(10));

let auto2 = new Auto("XYZ-789", 100, 1, 0);

console.log(auto2.tankol(100));

console.log(auto2.szaguld(10000));

console.log(auto2.szervizKm);

console.log(auto2.szaguld(10));

console.log(auto2.szerviz());

console.log(auto2.szaguld(10));

console.log(auto2);



/*
	3. //-[Tömb class]-//
	Készíts egy osztályt, mely egy tömböt tárolására alkalmas, és
      - Képes kiszamolni az elemek összegét, átlagát, minimumát, maximumát (ezek egy-egy külön függvény legyenek)
      - Egy másik ugyanilyen példány tömbjének elemeiből képes átvenni azokat az elemeket, amelyek még nem szerepelnek saját
      magában
*/

class Tomb {

    constructor(tomb) {

        this.tomb = tomb;

    }


    osszeg() {

        let osszeg = 0;

        for (let i = 0; i < this.tomb.length; i++) {

            osszeg += this.tomb[i];

        }

        return osszeg;

    }


    atlag() {

        if (this.tomb.length === 0) {
            return null;
        }

        return this.osszeg() / this.tomb.length;

    }


    minimum() {

        if (this.tomb.length === 0) {
            return null;
        }

        let min = this.tomb[0];

        for (let i = 1; i < this.tomb.length; i++) {

            if (this.tomb[i] < min) {

                min = this.tomb[i];

            }

        }

        return min;

    }


    maximum() {

        if (this.tomb.length === 0) {
            return null;
        }

        let max = this.tomb[0];

        for (let i = 1; i < this.tomb.length; i++) {

            if (this.tomb[i] > max) {

                max = this.tomb[i];

            }

        }

        return max;

    }


    atvesz(masikTomb) {

        for (let i = 0; i < masikTomb.tomb.length; i++) {

            let elem = masikTomb.tomb[i];

            if (!this.tomb.includes(elem)) {

                this.tomb.push(elem);

            }

        }

    }

}

let tomb1 = new Tomb([1, 2, 3, 4, 5]);

console.log(tomb1.tomb);

console.log("Összeg:", tomb1.osszeg());
console.log("Átlag:", tomb1.atlag());
console.log("Minimum:", tomb1.minimum());
console.log("Maximum:", tomb1.maximum());

let tomb2 = new Tomb([3, 4, 5, 6, 7, 8]);

console.log(tomb2.tomb);

tomb1.atvesz(tomb2);

console.log(tomb1.tomb);

console.log("Új összeg:", tomb1.osszeg());
console.log("Új átlag:", tomb1.atlag());
console.log("Új minimum:", tomb1.minimum());
console.log("Új maximum:", tomb1.maximum());

let uresTomb = new Tomb([]);

console.log(uresTomb.osszeg());
console.log(uresTomb.atlag());
console.log(uresTomb.minimum());
console.log(uresTomb.maximum());



/*
	4. //-[Kör]-//
	Készíts egy kör osztályt, mely konstruktora megkapja a kör
    - sugarát
    - x, y, koordinátáit. Itt jelenik meg a képernyőn.
    - háttérszínét

    Példáonyisításkor jöjjön létre egy div, melyből kört csinálunk, Adjuyk hozzá a body-hoz, és állítsuk be a pozicióját x, y
    koordinátákra.

    Az osztály rendelkezzen egy .moveToXY(x, y) metódussal, mely a kört az új pozicióba helyezi.
    Hogy látványos legyen a mozgás, adjatok hozzá egy css animációt, mely 1 másodperc alatt mozgatja át a kört az új
*/

let korCim = document.createElement("h2");
korCim.textContent = "4. Kör";
document.body.appendChild(korCim);

let korSzoveg = document.createElement("p");
korSzoveg.textContent = "A gombokra kattintva a körök új pozícióba mozognak.";
document.body.appendChild(korSzoveg);

class Kor {

    constructor(sugar, x, y, hatterszin) {

        this.sugar = sugar;
        this.x = x;
        this.y = y;
        this.hatterszin = hatterszin;

        this.elem = document.createElement("div");

        this.elem.style.width = sugar * 2 + "px";
        this.elem.style.height = sugar * 2 + "px";

        this.elem.style.borderRadius = "50%";

        this.elem.style.backgroundColor = hatterszin;

        this.elem.style.position = "absolute";

        this.elem.style.left = x + "px";
        this.elem.style.top = y + "px";

        this.elem.style.transition = "left 1s, top 1s";

        document.body.appendChild(this.elem);

    }


    moveToXY(x, y) {

        this.x = x;
        this.y = y;

        this.elem.style.left = x + "px";
        this.elem.style.top = y + "px";

    }

}

let kor1 = new Kor(30, 50, 150, "red");

let kor2 = new Kor(40, 150, 150, "blue");

let kor3 = new Kor(25, 260, 150, "green");

let korButton1 = document.createElement("button");
korButton1.textContent = "Piros kör mozgatása";
document.body.appendChild(korButton1);

korButton1.addEventListener("click", function() {

    kor1.moveToXY(300, 350);

});

let korButton2 = document.createElement("button");
korButton2.textContent = "Kék kör mozgatása";
document.body.appendChild(korButton2);

korButton2.addEventListener("click", function() {

    kor2.moveToXY(100, 450);

});

let korButton3 = document.createElement("button");
korButton3.textContent = "Zöld kör mozgatása";
document.body.appendChild(korButton3);

korButton3.addEventListener("click", function() {

    kor3.moveToXY(400, 200);

});

let visszaButton = document.createElement("button");
visszaButton.textContent = "Körök visszaállítása";
document.body.appendChild(visszaButton);

visszaButton.addEventListener("click", function() {

    kor1.moveToXY(50, 150);
    kor2.moveToXY(150, 150);
    kor3.moveToXY(260, 150);

});