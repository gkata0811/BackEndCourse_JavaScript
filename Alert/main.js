import { msg } from "module./assets/modules/alert/alert.js";

document.querySelector("#alert").addEventListener('click', () => {
    msg(`<p>Ez egy <b>Alert</b> ablak.<br>Kattints az <b>OK</b> gombra a bezáráshoz!</p>`);
});