const display = document.getElementById("display");

const buttons = document.querySelectorAll(".button");
const clearButton = document.getElementById("clear");
const equalsButton = document.getElementById("equals");
const backspaceButton = document.getElementById("backspace");
const decimalButton = document.getElementById("decimal");

// Números e operadores
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value !== null) {
      display.textContent += value;
    }
  });
});

// Limpar
clearButton.addEventListener("click", () => {
  display.textContent = "";
});

// Igual
equalsButton.addEventListener("click", () => {
  try {
    if (display.textContent.trim() === "") return;

    const result = eval(display.textContent);
    display.textContent = result;
  } catch (error) {
    display.textContent = "Erro";
  }
});

// Apagar
backspaceButton.addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1);
});

// Decimal
decimalButton.addEventListener("click", () => {
  const partes = display.textContent.split(/[+\-*/]/);
  const ultimoNumero = partes[partes.length - 1];

  if (!ultimoNumero.includes(".")) {
    display.textContent += ".";
  }
});