// Project: Calculator

// create div containers
const mainContainer = document.getElementById('mainContainer');
const calcContainer = document.createElement('div');
const input = document.createElement('input');
const buttonContainer = document.createElement('div');
const backSpace = document.createElement('button');


// append div containers
mainContainer.appendChild(calcContainer);
calcContainer.id = 'calcContainer';
calcContainer.appendChild(input);
input.id = 'input';
calcContainer.appendChild(buttonContainer);
buttonContainer.id = 'buttonContainer';


// create button elements
const addition = document.createElement('button');
const numSeven = document.createElement('button');
const numEight = document.createElement('button');
const numNine = document.createElement('button');
const subtraction = document.createElement('button');
const numFour = document.createElement('button');
const numFive = document.createElement('button');
const numSix = document.createElement('button');
const multiplication = document.createElement('button');
const numOne = document.createElement('button');
const numTwo = document.createElement('button');
const numThree = document.createElement('button');
const division = document.createElement('button');
const decimal = document.createElement('button');
const zero = document.createElement('button');
const equals = document.createElement('button');
const clear = document.createElement('button');

// add text to button


addition.textContent = '+';
addition.dataset.value = '+';
addition.id = 'opsColor'

numSeven.textContent = '7';
numSeven.dataset.value = '7';

numEight.textContent = '8';
numEight.dataset.value = '8';

numNine.textContent = '9';
numNine.dataset.value = '9';

subtraction.textContent = '-';
subtraction.dataset.value = '-';
subtraction.id = 'opsColor'

numFour.textContent = '4';
numFour.dataset.value = '4';

numFive.textContent = '5';
numFive.dataset.value = '5';

numSix.textContent = '6';
numSix.dataset.value = '6';

multiplication.textContent = '*';
multiplication.dataset.value = '*';
multiplication.id = 'opsColor'

division.textContent = '/';
division.dataset.value = '/';
division.id = 'opsColor'

zero.textContent = '0';
zero.dataset.value = '0';

numOne.textContent = '1';
numOne.dataset.value = '1';

numTwo.textContent = '2';
numTwo.dataset.value = '2';

numThree.textContent = '3';
numThree.dataset.value = '3';

decimal.textContent = '.';
decimal.dataset.value = '.';

equals.textContent = '=';
equals.dataset.value = '=';

clear.textContent = 'C';
clear.dataset.value = 'C';
clear.id = 'opsColor'

backSpace.textContent = '←';
backSpace.dataset.value = '←';

document.addEventListener('keydown', (e) => {
    const key = e.key;

    // Map keyboard keys to buttons using data-value
    let btn;

    if ((key >= '0' && key <= '9') || key === '.') {
        btn = document.querySelector(`button[data-value='${key}']`);
    } else if (['+', '-', '*', '/'].includes(key)) {
        btn = document.querySelector(`button[data-value='${key}']`);
    } else if (key === 'Enter') {
        btn = document.querySelector(`button[data-value='=']`);
    } else if (key === 'Backspace') {
        btn = document.querySelector(`button[data-value='←']`);
    } else if (key.toLowerCase() === 'c') {
        btn = document.querySelector(`button[data-value='C']`);
    }

    if (btn) {
        btn.click();
        btn.classList.add('button-active');
        setTimeout(() => {
            btn.classList.remove('button-active');
        }, 100);
    }
});



// append buttons to button container
buttonContainer.appendChild(addition);
buttonContainer.appendChild(numSeven);
buttonContainer.appendChild(numEight);
buttonContainer.appendChild(numNine);
buttonContainer.appendChild(subtraction);
buttonContainer.appendChild(numFour);
buttonContainer.appendChild(numFive);
buttonContainer.appendChild(numSix);
buttonContainer.appendChild(multiplication);
buttonContainer.appendChild(numOne);
buttonContainer.appendChild(numTwo);
buttonContainer.appendChild(numThree);
buttonContainer.appendChild(division);

buttonContainer.appendChild(decimal);
buttonContainer.appendChild(zero);
buttonContainer.appendChild(equals);
buttonContainer.appendChild(clear);
buttonContainer.appendChild(backSpace)

// event listeners and input
input.type = 'text';
input.value = '0';
input.readOnly = true;
let firstNumber = '';
let secondNumber = '';
let operator = '';
let justEvaluated = false;

//select all buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        //clear input
        if (value === 'C') {
            input.value = '0';
            firstNumber = '';
            secondNumber = '';
            operator = '';
            justEvaluated = false;
            return;
        }

        // backspace

        if (value === '←') {
            if (operator && secondNumber) {
                secondNumber = secondNumber.slice(0, -1);
            } else if (operator && !secondNumber) {
                operator = '';
            } else if (!operator && firstNumber) {
                firstNumber = firstNumber.slice(0, -1)
            }
                // input displays 0
            if (!firstNumber && !operator && !secondNumber) {
                input.value = '0';
            } else {
                input.value = firstNumber + operator + secondNumber;
            }
            return;
        }

        // equals button
        if (value === '=') {
            if (firstNumber && operator && secondNumber) {
                let result;
                const num1 = parseFloat(firstNumber);
                const num2 = parseFloat(secondNumber);


                //switch operators
                switch (operator) {
                    case '+':
                        result = num1 + num2;
                        break;
                    case '-':
                        result = num1 - num2;
                        break;
                    case '*':
                        result = num1 * num2;
                        break;
                    case '/':
                        result = num2 !== 0 ? num1 / num2 : 'Error';
                        break;
                }

                // prevent overflowing decimals
                if (typeof result === 'number') {
                    result = parseFloat(result.toFixed(10)).toString();
                }

                input.value = result;
                firstNumber = result.toString();
                operator = '';
                secondNumber = '';
                justEvaluated = true;
            }
            return;
        }

        //operators
        if (['+', '-', '*', '/'].includes(value)) {
            if (!firstNumber) return; // prevents operator first
            if (operator) return;
            operator = value;
            input.value += value;
            justEvaluated = false;
            return;
        }

        //numbers and decimals
        if (justEvaluated) {
            // clear previous result
            input.value = '';
            firstNumber = '';
            secondNumber = '';
            operator = '';
            justEvaluated = false;
        }

        // check decimal already exist
        if (value === '.') {
            if (!operator && firstNumber.includes('.')) return;
            if (!operator && secondNumber.includes('.')) return;
        }

        // append number
        if (!operator) {
            if (firstNumber === '' || firstNumber === '0') {
                firstNumber = value;
            } else {
                firstNumber += value;
            }
        } else {
            if (secondNumber === '' || secondNumber === '0') {
                secondNumber = value;
            } else {
                secondNumber += value;
            }
        }
        input.value = firstNumber + operator + secondNumber;

    });
});

/*------------------------------------------------- THE END 👌 ------------------------------------------------*/



