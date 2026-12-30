// DISPLAY ELEMENTS

const display = document.getElementById("display");
const expression = document.getElementById("expression");


// CALCULATOR VARIABLES

let firstNumber = "";
let secondNumber = "";
let currentNumber = "0";
let operator = "";
let result = 0;

let waitingForSecondNumber = false;
let calculationComplete = false;


// UPDATE DISPLAY

function updateDisplay(){
    display.textContent = currentNumber;
}


// CLEAR CALCULATOR

function clearCalculator(){

    firstNumber = "";
    secondNumber = "";
    currentNumber = "0";
    operator = "";
    result = 0;

    waitingForSecondNumber = false;
    calculationComplete = false;

    expression.textContent = "";

    updateDisplay();
}


// ENTER NUMBER

function enterNumber(number){

    if(calculationComplete){
        clearCalculator();
    }

    if(waitingForSecondNumber || currentNumber === "0"){

        currentNumber = number;
        waitingForSecondNumber = false;

    }
    else if(currentNumber === "-0"){

        currentNumber = "-" + number;

    }
    else{

        currentNumber += number;

    }

    updateDisplay();
}


// PERFORM CALCULATIONS

function calculate(){

    secondNumber = currentNumber;

    let a = Number(firstNumber);
    let b = Number(secondNumber);

    if(operator === "+"){
        result = a + b;
    }
    else if(operator === "-"){
        result = a - b;
    }
    else if(operator === "×"){
        result = a * b;
    }
    else if(operator === "÷"){
        result = a / b;
    }

    if(!Number.isFinite(result)){

        expression.textContent =
            firstNumber + " " + operator + " " + secondNumber + " =";

        currentNumber = "Error";
        operator = "";
        calculationComplete = true;
        waitingForSecondNumber = false;

        updateDisplay();

        return false;
    }

    result = Number(result.toPrecision(12));
    currentNumber = String(result);

    return true;
}


// SELECT OPERATOR

function selectOperator(selectedOperator){

    if(currentNumber === "Error"){
        return;
    }

    if(operator !== "" && !waitingForSecondNumber){

        if(!calculate()){
            return;
        }
    }

    if(!waitingForSecondNumber){
        firstNumber = currentNumber;
    }

    operator = selectedOperator;

    expression.textContent = firstNumber + " " + operator;

    currentNumber = "0";
    waitingForSecondNumber = true;
    calculationComplete = false;

    updateDisplay();
}


// EQUALS BUTTON

function showResult(){

    if(operator === "" || waitingForSecondNumber){
        return;
    }

    if(!calculate()){
        return;
    }

    expression.textContent =
        firstNumber + " " + operator + " " + secondNumber + " =";

    firstNumber = currentNumber;
    operator = "";

    calculationComplete = true;
    waitingForSecondNumber = false;

    updateDisplay();
}


// DECIMAL POINT

function enterDecimal(){

    if(calculationComplete){
        clearCalculator();
    }

    if(waitingForSecondNumber){

        currentNumber = "0.";
        waitingForSecondNumber = false;

    }
    else if(!currentNumber.includes(".")){

        currentNumber += ".";

    }

    updateDisplay();
}


// BACKSPACE

function deleteNumber(){

    if(currentNumber === "Error"){
        clearCalculator();
        return;
    }

    if(calculationComplete || waitingForSecondNumber){
        return;
    }

    currentNumber = currentNumber.slice(0, -1);

    if(currentNumber === "" || currentNumber === "-"){
        currentNumber = "0";
    }

    updateDisplay();
}


// POSITIVE AND NEGATIVE

function toggleSign(){

    if(currentNumber === "Error"){
        return;
    }

    waitingForSecondNumber = false;

    if(calculationComplete){
        expression.textContent = "";
    }

    if(currentNumber.startsWith("-")){
        currentNumber = currentNumber.slice(1);
    }
    else{
        currentNumber = "-" + currentNumber;
    }

    updateDisplay();
}


// NUMBER BUTTONS

const numberIds = [
    "zero", "one", "two", "three", "four",
    "five", "six", "seven", "eight", "nine"
];

numberIds.forEach(function(id, index){

    document.getElementById(id).addEventListener("click", function(){

        enterNumber(String(index));

    });

});


// OPERATOR BUTTONS

document.getElementById("add").addEventListener("click", function(){
    selectOperator("+");
});

document.getElementById("subtract").addEventListener("click", function(){
    selectOperator("-");
});

document.getElementById("multiply").addEventListener("click", function(){
    selectOperator("×");
});

document.getElementById("divide").addEventListener("click", function(){
    selectOperator("÷");
});


// OTHER BUTTONS

document.getElementById("equal").addEventListener("click", showResult);

document.getElementById("clear").addEventListener("click", clearCalculator);

document.getElementById("backspace").addEventListener("click", deleteNumber);

document.getElementById("decimal").addEventListener("click", enterDecimal);

document.getElementById("toggleSign").addEventListener("click", toggleSign);


// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event){

    if(event.ctrlKey || event.altKey || event.metaKey){
        return;
    }

    const key = event.key;

    if(key >= "0" && key <= "9" && key.length === 1){
        enterNumber(key);
    }
    else if(key === "+"){
        selectOperator("+");
    }
    else if(key === "-"){
        selectOperator("-");
    }
    else if(key === "*"){
        selectOperator("×");
    }
    else if(key === "/"){
        selectOperator("÷");
    }
    else if(key === "Enter" || key === "="){
        showResult();
    }
    else if(key === "."){
        enterDecimal();
    }
    else if(key === "Backspace"){
        deleteNumber();
    }
    else if(key === "Escape" || key === "Delete"){
        clearCalculator();
    }
    else{
        return;
    }

    event.preventDefault();

});


// INITIALISE CALCULATOR

clearCalculator();