console.log("try-catch");

/*
    Hibakezelés
*/

function kiir(p){
    console.log(p);
}

console.log("try előtt");


try {
    console.log("kiir előtt");
    
    kiirat("kefir");

    console.log("kiir után");
    
} catch (err){
    console.error("Hiba: " + err);
}

console.log("try után");

/*
    Kivételkezelés
*/

const ageInput = document.querySelector("#age");
const button = document.querySelector("#reg");
const messageElement = document.querySelector("#message");

button.addEventListener('click', () => {
    try {
        let age = ageInput.value.trim();

        if (age === '')
            throw "A mezőt kötelező kitölteni";

        age = Number(age);

        if (Number.isNaN(age))
            throw "Hibás adat";

        if (age < 10)
            throw "A személy túl fiatal.";

        if (age > 14)
            throw "A személy túl idős.";

        messageElement.classList.remove("err");
        messageElement.textContent = "Sikeres regisztráció.";
        
    } catch (error) {
        messageElement.classList.add("err");
        messageElement.textContent = error;
    } finally {
        ageInput.value = "";
    }
});