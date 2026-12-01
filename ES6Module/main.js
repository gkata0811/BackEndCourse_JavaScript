console.log("ES6 TextBox");

import * as textBox from "./textbox.js";

textBox.create({
    title: "Lorem ipsum",
    subtitle: "dolor sit amet",
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. <span id="sp1" style="color: red;">Officiis quo exercitationem dolore ipsam.</span> Sapiente distinctio enim odio voluptates eum sed perferendis',
    selector: "#content"
});

let t2 = textBox.create({
    title: "Dolor accusamus",
    subtitle: "perspiciatis dolore amet",
    text: "Dolor accusamus perspiciatis dolore amet minima natus maxime sit, ratione quidem laboriosam nobis totam nemo modi distinctio.",
    selector: "#content"
});

textBox.create({
    title: "Saepe",
    subtitle: "dolorem exercitationem",
    text: "Saepe in, dolorem exercitationem fugiat voluptatem vel similique incidunt perferendis aperiam cum suscipit maiores voluptatum facilis voluptatibus assumenda consectetur dolores?",
    selector: "#content"
});