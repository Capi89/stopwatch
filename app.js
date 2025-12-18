// ---------- TABS ----------
const tabStopwatch = document.getElementById("tabStopwatch");
const tabCountdown = document.getElementById("tabCountdown");
const stopwatch = document.getElementById("stopwatch");
const countdown = document.getElementById("countdown");

tabStopwatch.onclick = () => {
  stopwatch.classList.remove("hidden");
  countdown.classList.add("hidden");
  tabStopwatch.classList.add("active");
  tabCountdown.classList.remove("active");
};

tabCountdown.onclick = () => {
  countdown.classList.remove("hidden");
  stopwatch.classList.add("hidden");
  tabCountdown.classList.add("active");
  tabStopwatch.classList.remove("active");
};

// ---------- STOPWATCH ----------
let swRunning = false;
let swStartTime = 0;
let swElapsed = 0;
let swInterval;

const swTime = document.getElementById("swTime");
const swStart = document.getElementById("swStart");
const swLap = document.getElementById("swLap");
const swReset = document.getElementById("swReset");
const laps = document.getElementById("laps");

function formatSW(ms) {
  const cs = Math.floor(ms / 10) % 100;
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000);
  return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}.${String(cs).padStart(2,"0")}`;
}

function updateSW() {
  swElapsed = Date.now() - swStartTime;
  swTime.textContent = formatSW(swElapsed);
}

swStart.onclick = () => {
  if (!swRunning) {
    swRunning = true;
    swStartTime = Date.now() - swElapsed;
    swInterval = setInterval(updateSW, 10);
    swStart.textContent = "Pause";
    swLap.disabled = false;
    swReset.disabled = true;
  } else {
    swRunning = false;
    clearInterval(swInterval);
    swStart.textContent = "Start";
    swReset.disabled = false;
  }
};

swLap.onclick = () => {
  const li = document.createElement("li");
  li.textContent = swTime.textContent;
  laps.prepend(li);
};

swReset.onclick = () => {
  swElapsed = 0;
  swTime.textContent = "00:00.00";
  laps.innerHTML = "";
  swReset.disabled = true;
};

// ---------- COUNTDOWN ----------
const cdH = document.getElementById("cdH");
const cdM = document.getElementById("cdM");
const cdS = document.getElementById("cdS");
const cdTime = document.getElementById("cdTime");
const cdStart = document.getElementById("cdStart");
const cdPause = document.getElementById("cdPause");
const cdReset = document.getElementById("cdReset");
const cdMsg = document.getElementById("cdMsg");

let cdInterval;
let cdRemaining;

function updateCD() {
  if (cdRemaining <= 0) {
    clearInterval(cdInterval);
    cdTime.textContent = "00:00:00";
    cdMsg.textContent = "⏰ Tiempo terminado";
    cdPause.disabled = true;
    return;
  }
  cdRemaining--;
  const h = Math.floor(cdRemaining / 3600);
  const m = Math.floor((cdRemaining % 3600) / 60);
  const s = cdRemaining % 60;
  cdTime.textContent = `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

cdStart.onclick = () => {
  cdRemaining = (+cdH.value * 3600) + (+cdM.value * 60) + (+cdS.value);
  if (cdRemaining <= 0) return;
  cdMsg.textContent = "";
  cdInterval = setInterval(updateCD, 1000);
  cdStart.disabled = true;
  cdPause.disabled = false;
};

cdPause.onclick = () => {
  clearInterval(cdInterval);
  cdStart.disabled = false;
  cdPause.disabled = true;
};

cdReset.onclick = () => {
  clearInterval(cdInterval);
  cdTime.textContent = "00:00:00";
  cdMsg.textContent = "";
  cdStart.disabled = false;
  cdPause.disabled = true;
};
