let counter = 0;
let numLoop = "";
let oddLoop = "";
const multiFive = [];
function tickUp() {
	counter = counter + 1;
	document.getElementById("counter").innerHTML = counter;
}

function tickDown() {
	counter = counter - 1;
	document.getElementById("counter").innerHTML = counter;
}

function runForLoop() {
	for(let i = 0; i <= counter; i++) {
		numLoop = numLoop + i + " ";
		document.getElementById("forLoopResult").innerHTML = numLoop;
	}
}

function showOddNumbers() {
	for(let i = 0; i <= counter; i++) {
		if(i % 2 > 0) {
		oddLoop = oddLoop + i + " ";
		document.getElementById("oddNumberResult").innerHTML = oddLoop;}
	}
}

function addMultiplesToArray(){
	while(counter > 0){
		if(counter % 5 == 0){
			multiFive.push(counter);
		}
		counter = counter -1;
	}
	console.log(multiFive);
}


function Car(carType,carMPG,carColor){
	this.type = carType;
	this.mpg = carMPG;
	this.color = carColor;
}

function printCarObject(){
	let carTypeInput = document.getElementById('carType');
	let carMPGInput = document.getElementById('carMPG');
	let carColorInput = document.getElementById('carColor');
	
	let carType = carTypeInput.value;
	let carMPG = carMPGInput.value;
	let carColor = carColorInput.value;
	
	let newCar = new Car(carType,carMPG,carColor);
	console.log(newCar);
}

function changeColor(num){
	if(num == 1){
		document.getElementById("styleParagraph").style.color = "red";
	}
	else if (num == 2){
		document.getElementById("styleParagraph").style.color = "green";
	}
	else if (num == 3){
		document.getElementById("styleParagraph").style.color = "blue";
	}
}


function loadCar(carNum) {
	if(carNum == 1) {
		let carTypeBox = document.getElementById('carType');
		let carMPGBox = document.getElementById('carMPG');
		let carColorBox = document.getElementById('carColor');
		
		carTypeBox.value = carObject1.cType;
		carMPGBox.value = carObject1.cMPG;
		carColorBox.value = carObject1.cColor;
	}
	else if(carNum == 2){
		let carTypeBox = document.getElementById('carType');
		let carMPGBox = document.getElementById('carMPG');
		let carColorBox = document.getElementById('carColor');
		
		carTypeBox.value = carObject2.cType;
		carMPGBox.value = carObject2.cMPG;
		carColorBox.value = carObject2.cColor;
	}
	else if(carNum == 3){
		let carTypeBox = document.getElementById('carType');
		let carMPGBox = document.getElementById('carMPG');
		let carColorBox = document.getElementById('carColor');
		
		carTypeBox.value = carObject3.cType;
		carMPGBox.value = carObject3.cMPG;
		carColorBox.value = carObject3.cColor;
	}
	} 