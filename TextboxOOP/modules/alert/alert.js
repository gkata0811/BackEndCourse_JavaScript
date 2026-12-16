//alert modul

const styleUrl = new URL('./style.css', import.meta.url);

const response = await fetch(styleUrl);
const cssText = await response.text();

const sheet = new CSSStyleSheet();
await sheet.replace(cssText);

document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

const templateStr = `
    <div class="alert-overlay">
        <div class="alert-box">
            <div class="alert-content"></div>
            <button>OK!</button>
        </div>
    </div>
`;

const template = document.createElement('template');
template.innerHTML = templateStr.trim();

export function msg(htmlStr){
    const fragment = template.content.cloneNode(true);

    const overlayElement = fragment.querySelector('.alert-overlay');
    const contentElement = fragment.querySelector('.alert-content');
    const buttonElement  = fragment.querySelector('button');

    contentElement.innerHTML = htmlStr;

    buttonElement.addEventListener('click', () => {

        if (overlayElement.classList.contains('closing'))
            return;

        overlayElement.classList.add('closing');
        overlayElement.addEventListener('animationend', () => overlayElement.remove(), {once: true});
    });

    document.body.appendChild(fragment);
}