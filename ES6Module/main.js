import * as textBox from "./textbox.js";
import data from "./data.json" with { type: "json" };

data.forEach( d => {
    textBox.create(Object.assign({selector: "#content"}, d));
});