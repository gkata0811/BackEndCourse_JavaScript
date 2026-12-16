console.log("Calc");

const op1Input = document.querySelector("#operandus1");
const op2Input = document.querySelector("#operandus2");
const opInput = document.querySelector("#operator");
const display = document.querySelector("#display");


const calc = {
    add: {
        fn: (a, b) => a + b,
        text: "+" 
    },
    sub: {
        fn: (a, b) => a - b,
        text: "-"
    },
    mult: {
        fn: (a, b) => a * b,
        text: "*" 
    },
    div: {
        fn: (a, b) => a / b,
        text: "/"
    },
    mo: {
        fn: (a, b) => a % b,
        text: "%"
    },
    sqrt:{
        fn: (_, b) => Math.sqrt(b),
        text: "√"
    }
};

for (const key in calc){
    const option = document.createElement('option');
    option.value = key;
    option.textContent = calc[key].text;

    opInput.appendChild(option);
}

document.querySelector("#res").addEventListener('click', () => {
    let operandus1 = Number(op1Input.value);
    let operandus2 = Number(op2Input.value);
    let operator = opInput.value;
    
    display.textContent = calc[operator].fn(operandus1, operandus2);

});