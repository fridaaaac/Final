let scenes = document.getElementsByClassName("scene"); 

let alarm   = document.getElementById("alarm");    
let clothes = document.getElementById("clothes");  
let run     = document.getElementById("run");  

let scene0     = document.getElementById("scene0");
let snoozeBtn  = document.getElementById("snoozeBtn"); 
let fleeBtn    = document.getElementById("fleeBtn"); 
let barFill    = document.getElementById("barFill");
let wakeBtn    = document.getElementById("wakeBtn");
let againBtn   = document.getElementById("againBtn");

let currentState = 0;

function showState(n) {
  currentState = n;
  for (let i = 0; i < scenes.length; i++) {
    scenes[i].style.display = "none"; 
  }
  scenes[n].style.display = "flex";
}

/* Scene 0/1 */
scene0.addEventListener("click", startStory);
function startStory() {
  alarm.play();
  alarm.pause();
  alarm.currentTime = 0;
  showState(1);
  setTimeout(goToState2, 5000);
}

/* Scene 2 */
function goToState2() {
  showState(2);
  
  alarm.play(); 
}

fleeBtn.addEventListener("mousemove", function () {
  const rect = fleeBtn.getBoundingClientRect();
  const i = Math.floor(Math.random() * (window.innerWidth - rect.width)) + 1;
  const j = Math.floor(Math.random() * (window.innerHeight - rect.height)) + 1;
  fleeBtn.style.left = i + "px";
  fleeBtn.style.top = j + "px";
});
snoozeBtn.addEventListener("click", goToState3);

/* Scene 3 */
let holdTimer; 
function goToState3() {
  showState(3);
  alarm.pause();  
  alarm.currentTime = 0;
  barFill.style.transition = "none"; 
  barFill.style.width = "0%";
}

var downTimer = null;
document.addEventListener("mousedown", down);
document.addEventListener("mouseup", cancel);

function down()
{
  cancel();
  barFill.style.transition = "width 4s linear";
  barFill.style.width = "100%";
  downTimer = setTimeout(function() { action(); }, 4000);
}

function cancel()
{
  if (downTimer) 
  {
    clearTimeout(downTimer);
    downTimer = null;
  }
  barFill.style.transition = "none";
  barFill.style.width = "0%";
}

function action()
{
  downTimer = null;
  goToState4();
}

/* Scene 4 */
function goToState4() {
  showState(4);
  alarm.currentTime = 0;
  alarm.play(); 
  setTimeout(startGettingReady, 2500);
}

function startGettingReady() {
  if (currentState != 4) return; 
  scene4.style.animation = "none";  
  alarm.pause();  
  clothes.currentTime = 0;
  clothes.play();       
}
clothes.addEventListener("ended", playRun);

function playRun() {
  run.currentTime = 0;
  run.play(); 
}

/* Scene 5 */
wakeBtn.addEventListener("click", goToState5);
function goToState5() {
  showState(5);
  stopSounds();   
}

function stopSounds() {
  alarm.pause();
  alarm.currentTime = 0;
  clothes.pause();
  clothes.currentTime = 0;
  run.pause();
  run.currentTime = 0;
}

againBtn.addEventListener("click", reset);

function reset() {
  clearTimeout(holdTimer);
  stopSounds();
  barFill.style.transition = "none";
  barFill.style.width = "0%";
  scene4.style.animation = "";
  showState(0); 
}

showState(0);