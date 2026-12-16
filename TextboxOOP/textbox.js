import { msg } from "./modules/alert/alert.js";

const template = `
    <div class="text-box" id="">
        <h2></h2>
        <h4></h4>
        <p></p>
    </div>
`;

const div = document.createElement('div');
div.innerHTML = template;

const textBoxElement = div.firstElementChild;

export class TextBox{

    element;
    titleElement;
    subtitleElement;
    textElement;

    /**
     * Ez a függvény létrehoz egy szövegdobozt
     * @param {object} option - A paraméter leírása
     * @param {number} option.id
     * @param {string} option.title
     * @param {string} option.subtitle
     * @param {string} option.text
     * @param {string} option.selector - CSS selector - Itt jelenik meg a szövegdoboz
     * 
     * @returns {HTMLElement} 
     */

    constructor(option){

        const parentElement = document.querySelector(option.selector);

        this.element = textBoxElement.cloneNode(true);

        this.titleElement = this.element.querySelector("h2");
        this.subtitleElement = this.element.querySelector("h4");
        this.textElement = this.element.querySelector("p");

        this.title = option.title;
        this.subtitle = option.subtitle;
        this.text = option.text;

        this.subtitleElement.addEventListener('click', () => {
            msg(`A doboz azonosítója: ${option.id}`);
        });

        parentElement.appendChild(this.element);
    }

    set title(str){
        this.titleElement.textContent = str;
    }

    get title(){
        return this.titleElement.textContent;
    }

    set subtitle(str){
        this.subtitleElement.textContent = str;
    }

    get subtitle(){
        return this.subtitleElement.textContent;
    }

    set text(str){
        this.textElement.textContent = str;
    }

    get text(){
        return this.textElement.textContent;
    }

}