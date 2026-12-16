
console.log("tizenharmadik házi feladat");

document.addEventListener("DOMContentLoaded", function() {

    let style = document.createElement("style");

    style.textContent = `
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
        }

        .feladat {
            border: 1px solid #cccccc;
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 25px;
        }

        button, select {
            padding: 8px;
            margin: 5px;
            cursor: pointer;
        }

        button:disabled {
            cursor: not-allowed;
        }

        .komment {
            border-bottom: 1px solid #dddddd;
            padding: 10px;
            margin-bottom: 10px;
        }

        .komment h4 {
            margin-bottom: 5px;
        }

        .kockak {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin: 20px 0;
        }

        .kockaDoboz {
            text-align: center;
        }

        .kocka {
            width: 75px;
            height: 75px;
            border: 2px solid black;
            border-radius: 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 55px;
            background-color: white;
        }
    `;

    document.head.appendChild(style);


    let content = document.createElement("div");
    content.id = "content";
    document.body.appendChild(content);

    let focim = document.createElement("h1");
    focim.textContent = "JavaScript házi feladatok";
    content.appendChild(focim);


    let futarDiv = document.createElement("div");
    futarDiv.classList.add("feladat");
    content.appendChild(futarDiv);

    let futarCim = document.createElement("h2");
    futarCim.textContent = "1. A Megbízhatatlan Futár";
    futarDiv.appendChild(futarCim);

    let futarButton = document.createElement("button");
    futarButton.textContent = "Csomag kiszállítása";
    futarDiv.appendChild(futarButton);

    let futarEredmeny = document.createElement("p");
    futarDiv.appendChild(futarEredmeny);


    function csomagKiszallitas() {

        return new Promise(function(resolve, reject) {

            setTimeout(function() {

                let veletlen = Math.random();

                if (veletlen < 0.5) {
                    resolve("A csomag sikeresen megérkezett!");
                } else {
                    reject("A csomag kiszállítása sikertelen!");
                }

            }, 1000);

        });

    }


    futarButton.addEventListener("click", function() {

        futarButton.disabled = true;
        futarEredmeny.textContent = "A futár úton van...";

        csomagKiszallitas()
            .then(function(eredmeny) {

                console.log(eredmeny);
                futarEredmeny.textContent = eredmeny;

            })
            .catch(function(hiba) {

                console.log(hiba);
                futarEredmeny.textContent = hiba;

            })
            .finally(function() {

                futarButton.disabled = false;

            });

    });



    let delayDiv = document.createElement("div");
    delayDiv.classList.add("feladat");
    content.appendChild(delayDiv);

    let delayCim = document.createElement("h2");
    delayCim.textContent = "2. Delay";
    delayDiv.appendChild(delayCim);

    let delayButton = document.createElement("button");
    delayButton.textContent = "Delay kipróbálása";
    delayDiv.appendChild(delayButton);

    let delayEredmeny = document.createElement("p");
    delayDiv.appendChild(delayEredmeny);


    function delay(ms) {

        return new Promise(function(resolve) {

            setTimeout(function() {

                resolve();

            }, ms);

        });

    }


    async function delayTeszt() {

        delayButton.disabled = true;

        delayEredmeny.textContent = "Várakozás 3,5 másodpercig...";

        await delay(3500);

        delayEredmeny.textContent = "Letelt a 3,5 másodperc!";

        delayButton.disabled = false;

        alert("Hello");

    }


    delayButton.addEventListener("click", delayTeszt);



    let postDiv = document.createElement("div");
    postDiv.classList.add("feladat");
    content.appendChild(postDiv);

    let postCim = document.createElement("h2");
    postCim.textContent = "3. Post comments";
    postDiv.appendChild(postCim);

    let postSelect = document.createElement("select");
    postDiv.appendChild(postSelect);

    let postButton = document.createElement("button");
    postButton.textContent = "Listáz";
    postDiv.appendChild(postButton);

    let postUzenet = document.createElement("p");
    postDiv.appendChild(postUzenet);

    let kommentLista = document.createElement("div");
    postDiv.appendChild(kommentLista);


    async function postokBetoltese() {

        postSelect.disabled = true;
        postButton.disabled = true;

        postUzenet.textContent = "Bejegyzések betöltése...";

        try {

            let valasz = await fetch(
                "https://jsonplaceholder.typicode.com/posts"
            );

            if (!valasz.ok) {
                throw new Error("Nem sikerült betölteni a bejegyzéseket!");
            }

            let postok = await valasz.json();

            postSelect.innerHTML = "";

            for (let i = 0; i < postok.length; i++) {

                let option = document.createElement("option");

                option.value = postok[i].id;
                option.textContent = postok[i].title;

                postSelect.appendChild(option);

            }

            postUzenet.textContent = "Válassz egy bejegyzést!";

            postSelect.disabled = false;
            postButton.disabled = false;

        } catch (hiba) {

            console.log(hiba);
            postUzenet.textContent = "Hiba történt a betöltés során!";

        }

    }


    async function kommentekBetoltese() {

        let postId = postSelect.value;

        if (postId === "") {
            return;
        }

        postButton.disabled = true;

        kommentLista.innerHTML = "";
        postUzenet.textContent = "Kommentek betöltése...";

        try {

            let valasz = await fetch(
                "https://jsonplaceholder.typicode.com/posts/" +
                postId +
                "/comments"
            );

            if (!valasz.ok) {
                throw new Error("Nem sikerült betölteni a kommenteket!");
            }

            let kommentek = await valasz.json();

            for (let i = 0; i < kommentek.length; i++) {

                let kommentDiv = document.createElement("div");
                kommentDiv.classList.add("komment");

                let kommentNev = document.createElement("h4");
                kommentNev.textContent = kommentek[i].name;
                kommentDiv.appendChild(kommentNev);

                let kommentEmail = document.createElement("p");
                kommentEmail.textContent = kommentek[i].email;
                kommentDiv.appendChild(kommentEmail);

                let kommentSzoveg = document.createElement("p");
                kommentSzoveg.textContent = kommentek[i].body;
                kommentDiv.appendChild(kommentSzoveg);

                kommentLista.appendChild(kommentDiv);

            }

            postUzenet.textContent =
                "Betöltött kommentek száma: " + kommentek.length;

        } catch (hiba) {

            console.log(hiba);
            postUzenet.textContent = "Hiba történt a kommentek betöltésekor!";

        }

        postButton.disabled = false;

    }


    postButton.addEventListener("click", kommentekBetoltese);

    postokBetoltese();



    let kockaDiv = document.createElement("div");
    kockaDiv.classList.add("feladat");
    content.appendChild(kockaDiv);

    let kockaCim = document.createElement("h2");
    kockaCim.textContent = "4. Dobókocka";
    kockaDiv.appendChild(kockaCim);

    let kockaSzoveg = document.createElement("p");
    kockaSzoveg.textContent = "Öt dobókocka egyszerre történő dobása.";
    kockaDiv.appendChild(kockaSzoveg);

    let kockaTarolo = document.createElement("div");
    kockaTarolo.classList.add("kockak");
    kockaDiv.appendChild(kockaTarolo);


    class Dobokocka {

        #dobottSzam;

        constructor(renderTo) {

            this.#dobottSzam = 0;

            this.jelek = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

            this.elem = document.createElement("div");
            this.elem.classList.add("kocka");
            this.elem.textContent = "?";

            let szulo = document.querySelector(renderTo);

            if (szulo !== null) {
                szulo.appendChild(this.elem);
            }

        }


        dob() {

            this.#dobottSzam = Math.floor(Math.random() * 6) + 1;

            this.elem.textContent = this.jelek[this.#dobottSzam - 1];

            return this.#dobottSzam;

        }


        get eredmeny() {

            return this.#dobottSzam;

        }

    }


    let kockak = [];

    for (let i = 0; i < 5; i++) {

        let kockaDoboz = document.createElement("div");
        kockaDoboz.classList.add("kockaDoboz");

        kockaDoboz.id = "kockaDoboz" + i;

        kockaTarolo.appendChild(kockaDoboz);

        let kocka = new Dobokocka("#kockaDoboz" + i);

        kockak.push(kocka);

    }


    let dobasButton = document.createElement("button");
    dobasButton.textContent = "Dobás 5 kockával";
    kockaDiv.appendChild(dobasButton);

    let kockaEredmeny = document.createElement("p");
    kockaDiv.appendChild(kockaEredmeny);


    function osszesDobas() {

        dobasButton.disabled = true;

        let szamlalo = 0;

        let animacio = setInterval(function() {

            for (let i = 0; i < kockak.length; i++) {
                kockak[i].dob();
            }

            szamlalo++;

            if (szamlalo === 10) {

                clearInterval(animacio);

                let osszeg = 0;
                let eredmenyek = [];

                for (let i = 0; i < kockak.length; i++) {

                    let dobott = kockak[i].eredmeny;

                    eredmenyek.push(dobott);

                    osszeg += dobott;

                }

                kockaEredmeny.textContent =
                    "Dobások: " +
                    eredmenyek.join(", ") +
                    " | Összeg: " +
                    osszeg;

                console.log("Dobások:", eredmenyek);
                console.log("Összeg:", osszeg);

                dobasButton.disabled = false;

            }

        }, 100);

    }


    dobasButton.addEventListener("click", osszesDobas);

});