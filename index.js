// if else

const hour = 1000;

if (hour < 500){
    console.log("hour is less than 500");
} else if (hour < 200){
    console.log("hour is less than 200");
}else {
    console.log("hour is greater than 500");
}

let text = (hour < 1000) ? "hour is less than 1000" : "hour is greater than 1000";
console.log(text)

// switch
switch (new Date().getDay()){
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
        break;
    default:
        day = "The world is coming to an end";
}
console.log(day)

switch (new Date().getDay()){
    case 4:
    case 5:
        text = "It's almost the weekend";
        break
    case 0:
    case 6:
        text = " It's the weekend!";
        break
    default:
        text = "The world is coming to an end";
}
console.log(text)

// for looop
let texts = "the dog ate the bone";

for (let i=0; i < 10; i++){

    console.log(i);
}

const cars = ["BMW", "Volvo", "Saab", "Ford"];
let len = cars.length;

let t = "";
for(let i = 0; i < len; i++){
    console.log(t = cars[i]);
}
// while loop
let i = 0
while(i < 10){
    let textx = "the number is " + i;
    i++;
    console.log(textx)
}

// manipulating strings
let w = "We are the so-called \"Vikings\" from the \n north";
console.log(w);

const f = [1, 2, 3, 4];
f1 = f
console.log(f)

// functions
function sayHello(){
    console.log ("hello world");
}
let sd = sayHello();

const adds = () => {return "Hello World"};



