console.log("Bevliszt");

const content = document.querySelector('#content');

const input = document.createElement('input');
input.type = "text"; 

content.appendChild(input);

const button = document.createElement('button');
button.textContent = "Hozzáad";

content.appendChild(button);

const buttonDel = document.createElement('button');
buttonDel.textContent = "Törlés";

content.appendChild(buttonDel);


const list = document.createElement('ul');
content.appendChild(list);

function reset(){
    input.value = "";
    button.textContent = "Hozzáad";
}

button.addEventListener('click', () => {
    let text = input.value.trim();

    if (text.length < 2){
        // hibaüzenet ha szeretnénk
        return ;
    }

    const highlightLi = list.querySelector(".highlight");
    if (highlightLi){

        highlightLi.textContent = text;
        highlightLi.classList.remove('highlight');

        reset();
        
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;
    //li.contentEditable = true;

    li.addEventListener('click', (event) => {

        if (event.ctrlKey){
            
            const highlightLi = list.querySelector(".highlight");

            if (highlightLi)
                highlightLi.classList.remove('highlight');

            if (li !== highlightLi){
                li.classList.add('highlight');
                input.value = li.textContent;
                button.textContent = "Mentés";
            } else {
                reset();
            }

            return;
        }
        
        li.classList.toggle('done');
    });

    list.appendChild(li);

    input.value = "";
});

input.addEventListener('keydown', (event) => {
    //console.log(event);
    if (event.key === "Enter")
        button.click();
});

buttonDel.addEventListener('click', () => {
    if (confirm("Biztos, hogy ki szeretnéd törölni a kihúzott erlemeket?"))
        document.querySelectorAll('li.done').forEach(elem => elem.remove());
});


//#region Állapot mentés
let listItems = [];

window.addEventListener("beforeunload", () => {
    
    listItems = [];

    list.querySelectorAll('li').forEach( li => {
        listItems.push({
            text: li.textContent,
            done: li.classList.contains('done')
        });
    });

    localStorage.setItem("listItems", JSON.stringify(listItems));
});
//#endregion

//#region Mentett állapot visszatöltése

const storageItems = localStorage.getItem("listItems");

if (storageItems){

    listItems = JSON.parse(storageItems);
    
    for (const item of listItems){
        input.value = item.text;
        button.click();

        if (item.done)
            list.lastElementChild.classList.add("done")
    }
}
//#endregion

/*
    Teszt adatok:
*/

/*
let listItems = [
    {
        text: "Kenyér",
        done: true
    }, {
        text: "Só",
        done: true
    }, {
        text: "Cukor",
        done: false
    }, {
        text: "Olaj",
        done: false
    },{
        text: "Liszt",
        done: false
    },{
        text: ":lesztő",
        done: true
    }, {
        text: "Alma",
        done: false
    }
];


//*/