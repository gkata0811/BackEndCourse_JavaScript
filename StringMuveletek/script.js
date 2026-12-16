console.log("Sztringműveletek");


/*
    Sztringek - Krakterláncok

    - A stringnek is van hossza
        .length

    - A sztringben az egyes karaktereket a sorszámuk alapján el tudjuk érni
    mintha csak egy tömb lenne (egy karakter típusú tömb)


    Escape szekvenciák:

        \r - carriage return - kocsi vissza
        \n - new line
        \t - vízszintes tabulátor
        \v - függőleges tabulátor
        \s - szóköz       
        \" - idézőjel
        \\ - visszaper jel      



*/

let s = "Ez egy \n\t\"egyszerű\"\nszöveg";

console.log(s);

/*
    Sztringkezelő függvények
*/

let email = "  Teszt.Elek@email.hu ";

/*
    .charAt(index) - visszaadja az "index" indexen álló karaktert
    .at(index) - visszaadja az "index" indexen álló karaktert
        - negatív indexeket is elfogad, a -5, hátulról az 5-ik karakter
    .charCodeAt(index) - visszaadja az "index" indexen lévő karakter kódját (ASCII-CODE)

    String.fromCharCode(code:number) - visszatér a "code" kódu karakterrel, mint string

    Pl: Tisztítsuk meg a fölösleges üres karakterektől az email váltoizót, és állítsuk helyre a karaktereket.

    .trim() - Eltávolítja az üres részeket a string elejéről és végéről.
    .trimStart() - Eltávolítja az üres részeket a string elejéről.
    .trimEnd() - Eltávolítja az üres részeket a string végéről.

    .toUpperCase() - Visszatér a hívó string csupa nagybetűs változatával
    .toLowerCase() - Visszatér a hívó string csupa kisbetűs változatával

*/

console.log(email);

email = email.trim().toLowerCase();

console.log(email);

/*
    Stringkeresés

    .includes(searchString):boolean - true értékkel tér vissza, ha a "SerachString" benne van a hívó sztringbe.
    .indexOf(searchString, ?startIndex):number - visszatér a keresett string (searchString) első előfordulásának indexével (azzal az indexel, ahol a keresett string kezdődik)
        - Ha a keresett sztring nincs a hívó sztringben akkor -1 a visszatérési érték
        - a "startIndex" opcionális: Ettől az indextől kezdve keres, ha nem adjuk, meg, default értéke a 0

    .lastIndexOf(searchString, ?startIndex):number - visszatér a keresett string (searchString) utolsó előfordulásának indexével
        - Ha a keresett sztring nincs a hívó sztringben akkor -1 a visszatérési érték
        - a "startIndex" opcionális: Ettől az indextől kezdve keres, ha nem adjuk, meg, default értéke a 0
*/

console.log(
    email.includes("@") ? `A "${email}" lehet egy email cím` : `Az "${email}" nem lehet email cím`
);

/*
    Feladat: Nézzük meg, hogy az "email" változóban, az utolsó "." karakter a "@" karakter mögött van-e.
    Ha igen, erősítsük meg, hogy ez valóban lehet egy email cím, ha nincs így, akkor jelenítsük meg, hogy ez nem lehet email cím.
*/

console.log(
    email.lastIndexOf("@") < email.lastIndexOf(".") ? 
        `A "${email}" lehet egy email cím` : 
        `Az "${email}" nem lehet email cím`
);

/*
    .startsWith(searchString, ?startIndex):boolean - true értékkel tér vissza, ha a string a "searchString"-ben meghatározott szöveggel kezdődik
        - a "startIndex" opcionális: Ettől az indextől kezdve keres, ha nem adjuk, meg, default értéke a 0


    .endsWith(searchString, ?endIndex):boolean - true értékkel tér vissza, ha a string a "searchString"-ben meghatározott szöveggel végződik
        - a "endIndex" opcionális: Ettől az indextől kezdve keres, ha nem adjuk, meg, default értéke a hívó string hossza - 1
        (vagyis jobbról balra számol)
*/

/*
    String egy szakasza

    .slice(startIndex:number, ?endIndex:number) - visszatér a startIndex és endIndex közti szakasszal
        - endIndex opcionális, default értéke .length - 1
*/

/*
    Keressük meg az email "kiterjesztését"
*/

console.log(
    email.slice(email.lastIndexOf(".") + 1)
);

/*
    Stringek darabolása:

    .split(separator:string):array - feldarabolja a stringet egy sztring (separator) mentén, és visszatér egy tömbbel
        - a tömb nem tartalmazza a separator stringet
*/

let path = "/site/pages/2026-05-12/site-name";

let pathChunks = path.split("/");

console.log(pathChunks);


// YYYY-MM-DD hh:mm:ss

/*
    Szövegek cseréje

    .replace(mit:string|RegExp, mire:string|function) - a "mit" paraméter értékét, lecseréli, a "mire" paraméter értékére, az első találatig
    .replaceAll(mit, mire) - a "mit" paraméter értékét, lecseréli, a "mire" paraméter értékére, az összes találat esetében
*/

let barna = "Barna szereti a barna színt, ezért barna kabátja van.";

console.log(
    barna.replace("barna", "piros")
);

console.log(
    barna.replaceAll("barna", "piros")
);

let kata = "Kata alma kompótot főz, és körte lekvárt tett a pitébe.";

console.log(
    kata.replace(/alma|körte/g, "meggy")
);


console.log(
    barna.replace(/barna/gi, function(mit){
        return mit[0] == "B" ? "Piros" : "piros";
    })
);