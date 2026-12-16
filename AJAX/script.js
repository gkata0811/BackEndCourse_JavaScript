console.log("AJAX");

/*
    Időzített scriptek

    setTimeout(fn, ms):number - az "fn" függvényt lefuttatja "ms" ezredmásodperc múlva 
        és visszatés az időzítés ID-jával.
    clearTimeout(timerID) - törli a timerID-val azonosított időzítőt.

    setInterval(fn, ms) - az "fn" függvényt "ms" ezredmásodpercenként lefuttatja
        és visszatés az időzítés ID-jával.
    clearInterval(timerID) - törli a timerID-val azonosított időzítőt.
    
*/

console.log("Időzítés előtt");

setTimeout(() => {
    console.log("Hello");
}, 1500);

console.log("Időzítés után");

// Digitális óra készítése setInterval segítségével

const clockDisplay = document.querySelector('#clock');

const clock = () => {
    let d = new Date();
    clockDisplay.innerHTML = d.toLocaleTimeString("hu-HU");
};

clock();

setInterval(clock, 1000);

/*
    Dinamikus adatbetöltés
*/

const content = document.querySelector('#content');

/*
console.log('fetch előtt');


fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
        content.innerHTML = `
            <ul>
                <li>${data.map( d => d.name).join('</li><li>')}</li>
            </ul>
        `;
    });

console.log('fetch után');
*/

(async function(){
    
    console.log('fetch előtt');

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        
        content.innerHTML = `
            <ul>
                <li>${data.map( d => d.name).join('</li><li>')}</li>
            </ul>
        `;
    } catch(err){
        console.error("Hiba a betöltés során: "+err);
    }
    

    console.log('fetch után');
    
})();

/*

    https://api.example.com:443/v1/products/42?color=red&sort=price#reviews
    └─┬─┘   └──────┬──────┘└┬─┘└──────┬─────┘└──────────┬─────────┘└──┬───┘
    protokoll    host     port     útvonal        query string    fragment
    └──────────── origin ────────────┘


    Objectből készítsetek, query string-et

*/