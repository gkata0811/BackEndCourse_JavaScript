console.log("Üdvözöllek");

let userName = prompt("Add meg a neved");

/*
let num = 125;

alert("Üdvözöllek kedves " + user);
*/

let htmlString = "Üdvözöllek kedves <strong>" + userName + "</strong>";

document.getElementById("content").innerHTML = htmlString;

/*
    - betöltés defer attribútum segítségével: Az így létrehozott javascript, az oldal betöltésével egyidőben töltődik be,
        és csak azután fut le, amiután a teljes oldal betöltődött.

    - betöltés async attribútum segítségével: Az így létrehozott javascript, az oldal betöltésével egyidőben töltődik be,
        viszont azonnal lefut, ahogy betöltődött.
*/