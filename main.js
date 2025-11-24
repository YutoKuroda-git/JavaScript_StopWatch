
const numberCount = document.getElementById('number-count');
const start = document.getElementById('btn-start');
const stop = document.getElementById('btn-stop');
const reset = document.getElementById('btn-reset');

let stopwatch;
let elapsedMs = 0;
let startMs;

start.addEventListener('click', function() {
    start.disabled = true;
    stop.disabled = false;
    reset.disabled = false;

    startMs = Date.now();
    startMs -= elapsedMs;
    
    stopwatch = setInterval(function() {
        const nowMs = Date.now();
        elapsedMs = nowMs - startMs;
        const ms = elapsedMs % 1000;
        const firstDigit = Math.floor(ms / 100);
        const s = Math.floor(elapsedMs / 1000) % 60;
        const m = Math.floor(elapsedMs / 1000 / 60) % 60;
        const hour = Math.floor(elapsedMs / 1000 / 60 / 60) % 24;
        numberCount.textContent = hour + ' : ' + m + ' : ' + s + ' : ' + firstDigit;
}, 10);
});

stop.addEventListener('click', function() {
   clearInterval(stopwatch);
   stop.disabled = true;
   start.disabled = false;
})

reset.addEventListener('click', function() {
    clearInterval(stopwatch);
    elapsedMs = 0;
    numberCount.textContent = '0 : 0 : 0 : 0';
    reset.disabled = true;
    stop.disabled = true;
    start.disabled = false;
})
