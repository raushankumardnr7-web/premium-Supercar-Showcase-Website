const car = document.getElementById("car");


function changeColor(color)
{

switch(color)
{

case "red":
car.style.filter =
"drop-shadow(0 0 30px red) hue-rotate(0deg)";
break;


case "blue":
car.style.filter =
"drop-shadow(0 0 30px cyan) hue-rotate(160deg)";
break;


case "yellow":
car.style.filter =
"drop-shadow(0 0 30px yellow) hue-rotate(60deg)";
break;


case "white":
car.style.filter =
"drop-shadow(0 0 30px white)";
break;

}

}

// Engine Start

function startEngine(){

document
.getElementById("status")
.innerHTML =
"🔥 Engine Started! Ready To Race";

}



// Launch Animation

function launchCar(){

const car =
document.getElementById("car");


car.style.transform =
"translateX(800px)";


setTimeout(()=>{

car.style.transform =
"translateX(0)";

},1000);

}



// Speedometer


function changeSpeed(){

let speed =
document.getElementById("speed")
.value;


document
.getElementById("speedValue")
.innerHTML = speed;


document
.getElementById("needle")
.style.transform =
`rotate(${speed/2}deg)`;

}



// Gallery Slider


let cars=[

"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",

"https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900",

"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"

];


let index=0;


function nextCar(){

index++;

if(index>=cars.length)
index=0;


document
.getElementById("garage")
.src=cars[index];

}



function previousCar(){

index--;


if(index<0)
index=cars.length-1;


document
.getElementById("garage")
.src=cars[index];

}