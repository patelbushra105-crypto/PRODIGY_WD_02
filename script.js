let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let lapCounter = 1;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay() {

    let h = String(hours).padStart(2,'0');
    let m = String(minutes).padStart(2,'0');
    let s = String(seconds).padStart(2,'0');

    display.innerHTML = `${h}:${m}:${s}`;
}

function stopwatch(){

    seconds++;

    if(seconds === 60){
        seconds = 0;
        minutes++;
    }

    if(minutes === 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("start").onclick = () => {

    if(timer !== null) return;

    timer = setInterval(stopwatch,1000);
};

document.getElementById("pause").onclick = () => {

    clearInterval(timer);
    timer = null;
};

document.getElementById("reset").onclick = () => {

    clearInterval(timer);

    timer = null;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
    lapList.innerHTML = "";
    lapCounter = 1;
};

document.getElementById("lap").onclick = () => {

    if(hours === 0 && minutes === 0 && seconds === 0)
        return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapCounter}</span>
        <span>${display.innerText}</span>
    `;

    lapList.prepend(li);
    lapCounter++;
};

updateDisplay();