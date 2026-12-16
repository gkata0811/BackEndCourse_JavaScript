console.log("if");

/*
    if (feltétel){
        // Ez a kódblokk akkor fut le, ha a feltétel igaz
    } else {
        // Ez a kódblokk akkor fut le, ha a feltétel hamis
    }
*/

/*
    Olvassunk be egy életkort, és ha az életkor nagyobb, mint 18, akkor írjuk ki, hogy nagykorú
    ellentkező esetben poedig azt, hogy kiskoru
*/

let eletkor = Number(prompt("Add meg a korod"));

if (eletkor >= 18){
    alert("Nagykoru");
} else {
    alert("Kiskoru");
}

/*
    feltételes operátor
*/

// példa heéytelen használatra
eletkor >= 18 ? console.log("[Nagykoru]") : console.log("[Kiskoru]");

// pálda a helyes használatra
let korhatarozo = eletkor >= 18 ? "Nagykoru" : "Kiskoru";

console.log(korhatarozo);