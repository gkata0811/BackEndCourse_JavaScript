console.log("OOP");

class Ember{

    firstName;
    lastName;
    #age; //privát változó

    /*
        A Konstruktor, akkor fut le, amikor létrehozunk az osztályból egy új példényt
        pl: let ember = new Ember();
    */
    constructor(lastName, firstName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.#age = age;
    }

    bemutatkozas(){
        return `A nevem ${this.lastName} ${this.firstName} és ${this.#age} éves vagyok.`;
    }

    set age(v){
        v = Number(v);
        if (Number.isNaN(v) || v < 0 || v > 120)
            return; 

        this.#age = v;
    } 

    get age(){
        return this.#age;
    }

}

let ember1 = new Ember("Teszt", "Elek", 30);
let ember2 = new Ember("Gipsz", "Jakab", 28);


class Melos extends Ember{
    profession;

    constructor(lastName, firstName, age, profession){
        super(lastName, firstName, age); // LEfuttatja a szülő osztály konstruktorát
        this.profession = profession;
    }

    bemutatkozas(){
        return `${this.firstName} a nevem és ${this.profession} vagyok.`;
    }
}


let melos1 = new Melos("Ács", "Feri", 25, "Asztalos");
