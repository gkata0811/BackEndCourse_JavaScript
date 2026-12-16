console.log("Zárványok");

/*
    - A zárványok olyan függvények, amelyek emlékeznek a köryezetükre - ezt a környezetet hívjuk 
    lexikális hatókörnek

*/

function autoGyar(neve){

    let sorozatszam = 0;

    return function autoKeszites(tipus){
        return `${neve} — ${tipus}-${++sorozatszam}`;
    }
}

const audiGyar = autoGyar("Audi");
const volvoGyar = autoGyar("Volvo");

console.log(
    audiGyar("Q5")
);

console.log(
    audiGyar("A8")
);

console.log(
    volvoGyar("XC70")
);

console.log(
    volvoGyar("V60")
);


function makeCounter(name){
    let count = 0; 

    return function(){
        count++;
        return `${name}: ${count}`;
    }
}

const pontszamok = makeCounter("Pontszám");
const hibapontok = makeCounter("Hibapont");

console.log(
    pontszamok()
);

console.log(
    pontszamok()
);

console.log(
    hibapontok()
);

console.log(
    pontszamok()
);