const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Calculator</title>

<style>

*{
  margin:0;
  padding:0;
  box-sizing:border-box;
  font-family: "Segoe UI", sans-serif;
}

body{
  height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:#1f1f1f;
}

.calculator{
  width:325px;
  background:#f3efec;
  border-radius:8px;
  padding:4px;
  box-shadow:0 0 5px rgba(0,0,0,0.4);
}

#display{
  width:100%;
  height:80px;
  border:2px solid #222;
  border-radius:5px;
  background:#f3efec;
  font-size:58px;
  text-align:right;
  padding:10px;
  outline:none;
}

.memory{
  display:grid;
  grid-template-columns:repeat(6,1fr);
  text-align:center;
  font-size:14px;
  color:#999;
  margin:10px 0;
}

.buttons{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:3px;
}

button{
  height:52px;
  border:1px solid #ddd2cc;
  border-radius:4px;
  background:#faf8f6;
  font-size:30px;
  cursor:pointer;
}

button:hover{
  background:#ece7e4;
}

.operator{
  font-size:28px;
}

.equal{
  background:#0b6fc7;
  color:white;
  font-size:30px;
}

.equal:hover{
  background:#095ea8;
}

.small{
  font-size:26px;
}

</style>
</head>

<body>

<div class="calculator">

<input type="text" id="display" value="0" readonly>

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
  <button onclick="clearAll()">CE</button>
  <button onclick="clearAll()">C</button>
  <button onclick="backspace()">⌫</button>

  <button class="small" onclick="inverse()">⅟x</button>
  <button class="small" onclick="square()">x²</button>
  <button class="small" onclick="sqrt()">²√x</button>
  <button class="operator" onclick="press('/')">÷</button>

  <button onclick="press('7')">7</button>
  <button onclick="press('8')">8</button>
  <button onclick="press('9')">9</button>
  <button class="operator" onclick="press('*')">×</button>

  <button onclick="press('4')">4</button>
  <button onclick="press('5')">5</button>
  <button onclick="press('6')">6</button>
  <button class="operator" onclick="press('-')">−</button>

  <button onclick="press('1')">1</button>
  <button onclick="press('2')">2</button>
  <button onclick="press('3')">3</button>
  <button class="operator" onclick="press('+')">+</button>

  <button onclick="toggleSign()">+/-</button>
  <button onclick="press('0')">0</button>
  <button onclick="press('.')">.</button>
  <button class="equal" onclick="calculate()">=</button>

</div>

</div>

<script>

const display = document.getElementById("display");

function press(value){

  if(display.value === "0" || display.value === "Error"){
    display.value = value;
  }
  else{
    display.value += value;
  }
}

function clearAll(){
  display.value = "0";
}

function backspace(){

  if(display.value.length > 1){
    display.value = display.value.slice(0,-1);
  }
  else{
    display.value = "0";
  }
}

function calculate(){

  try{
    display.value = eval(display.value);
  }
  catch{
    display.value = "Error";
  }
}

function square(){
  display.value = Math.pow(parseFloat(display.value),2);
}

function sqrt(){
  display.value = Math.sqrt(parseFloat(display.value));
}

function inverse(){
  display.value = 1 / parseFloat(display.value);
}

function toggleSign(){
  display.value = parseFloat(display.value) * -1;
}

document.addEventListener("keydown", function(event){

  const key = event.key;

  if(!isNaN(key)){
    press(key);
  }

  if(key === "+" || key === "-" || key === "*" || key === "/" || key === "."){
    press(key);
  }

  if(key === "Enter"){
    calculate();
  }

  if(key === "Backspace"){
    backspace();
  }

  if(key === "Escape"){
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