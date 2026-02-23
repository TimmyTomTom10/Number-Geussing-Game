


const min = 1;
const max = 100;
const myGeuss = document.getElementById("geuss");
const mySubmit = document.getElementById("mySubmit");
const answer = document.getElementById("answer");
const numOfGeuss = document.getElementById("numOfGeusses");
let geuss;
let attempts = 0;
let running = true;

const randNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randNum);
    

    mySubmit.onclick = function(){
        if(!running) return;
        geuss = Number(myGeuss.value);
        if(isNaN(geuss)){
            window.alert("Please enter a valid number");
        }
        else if(geuss < min || geuss > max){
            alert("Please enter a valid number");
        }
        else{
            attempts++;
            numOfGeuss.textContent = `Number of Geusses: ${attempts}`;
            if(geuss > randNum){
                answer.textContent = "Too high!";
            }
            else if(geuss < randNum){
                answer.textContent = "Too low!";
            }
            else{
                answer.textContent = "You got it!";
                running = false;
            }
    }
}

console.log("finished");


