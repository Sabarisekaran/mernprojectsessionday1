const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
<!DOCTYPE html>
<html>
<head>
  <title>Calculator</title>
  <style>
    body {
      margin: 0;
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ddd;
      font-family: Arial, sans-serif;
    }

    .calculator {
      width: 320px;
      background: #f8f2ef;
      padding: 4px;
      border-radius: 6px;
      box-shadow: 0 0 5px gray;
    }

    #display {
      width: 100%;
      height: 75px;
      font-size: 42px;
      text-align: right;
      padding: 10px;
      box-sizing: border-box;
      border: 2px solid black;
      border-radius: 5px;
      background: #f7eee9;
    }

    .memory {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 2px;
      margin: 8px 0;
      color: #888;
      font-size: 13px;
      text-align: center;
    }

    .buttons {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 3px;
    }

    button {
      height: 50px;
      font-size: 18px;
      border: 1px solid #e0d5d0;
      background: #faf7f5;
      border-radius: 4px;
      cursor: pointer;
    }

    button:hover {
      background: #eee;
    }

    .equal {
      background: #0b78d0;
      color: white;
      font-size: 24px;
    }

    .equal:hover {
      background: #0869b8;
    }
  </style>
</head>

<body>

  <div class="calculator">
    <input id="display" value="0" readonly>

    <div class="memory">
      <span>MC</span>
      <span>MR</span>
      <span>M+</span>
      <span>M−</span>
      <span>MS</span>
      <span>M⌄</span>
    </div>

    <div class="buttons">
      <button onclick="press('%')">%</button>
      <button onclick="clearEntry()">CE</button>
      <button onclick="clearAll()">C</button>
      <button onclick="backspace()">⌫</button>

      <button onclick="inverse()">1/x</button>
      <button onclick="square()">x²</button>
      <button onclick="sqrt()">²√x</button>
      <button onclick="press('/')">÷</button>

      <button onclick="press('7')">7</button>
      <button onclick="press('8')">8</button>
      <button onclick="press('9')">9</button>
      <button onclick="press('*')">×</button>

      <button onclick="press('4')">4</button>
      <button onclick="press('5')">5</button>
      <button onclick="press('6')">6</button>
      <button onclick="press('-')">−</button>

      <button onclick="press('1')">1</button>
      <button onclick="press('2')">2</button>
      <button onclick="press('3')">3</button>
      <button onclick="press('+')">+</button>

      <button onclick="toggleSign()">+/−</button>
      <button onclick="press('0')">0</button>
      <button onclick="press('.')">.</button>
      <button class="equal" onclick="calculate()">=</button>
    </div>
  </div>

<script>
  const display = document.getElementById("display");

  function press(value) {
    if (display.value === "0" || display.value === "Error") {
      display.value = value;
    } else {
      display.value += value;
    }
  }

  function clearAll() {
    display.value = "0";
  }

  function clearEntry() {
    display.value = "0";
  }

  function backspace() {
    if (display.value.length > 1) {
      display.value = display.value.slice(0, -1);
    } else {
      display.value = "0";
    }
  }

  function calculate() {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  }

  function square() {
    display.value = Math.pow(parseFloat(display.value), 2);
  }

  function sqrt() {
    display.value = Math.sqrt(parseFloat(display.value));
  }

  function inverse() {
    display.value = 1 / parseFloat(display.value);
  }

  function toggleSign() {
    display.value = parseFloat(display.value) * -1;
  }

  document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (!isNaN(key)) {
      press(key);
    }

    if (key === "+" || key === "-" || key === "*" || key === "/" || key === ".") {
      press(key);
    }

    if (key === "Enter") {
      calculate();
    }

    if (key === "Backspace") {
      backspace();
    }

    if (key === "Escape") {
      clearAll();
    }
  });
</script>

</body>
</html>
  `);
});

server.listen(3001, () => {
  console.log("Calculator running at http://localhost:3001");
});