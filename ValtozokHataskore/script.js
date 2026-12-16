console.log("Hatókör");

let global = "Globális";
var superGlobal = "SzuperGlobális változó";


// Blokk szintű hatókör
{
    let blokk = "Blokk szintű változó"; // csak a blokkban él
    var varBlokk = "Varral létrehozott változó egy blokkban";

    console.log(global);
    console.log(blokk);
}

console.log(varBlokk); //mivel var-al hoztuk létre, a blokkon kívül is látszik
//console.log(blokk); // let-el létrehozott változó nem látszik a blokkon kívül

// Függvény hatókör
function teszt(){

    let local = "Teszt";
    var valtozo = "TesztVar";

    console.log(global);
    console.log(local);
    console.log(valtozo);
}

teszt();

// console.log(local); // hiba, a függvényben létrehozott változók a függvényben maradnak
// console.log(valtozo); // hiba, a függvényben létrehozott változók a függvényben maradnak