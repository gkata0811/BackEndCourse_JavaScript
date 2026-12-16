
import data from "./data.json" with { type: "json" };
import { TextBox } from "./textbox.js";

const boxes = [];

data.forEach( d => {
    boxes.push(new TextBox(Object.assign({selector: "#content"}, d)));
});

window.boxes = boxes;