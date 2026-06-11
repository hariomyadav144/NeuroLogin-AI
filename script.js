const password =
document.getElementById("password");

const statusText =
document.getElementById("status");

password.addEventListener("focus",()=>{

document.querySelectorAll(".eye")
.forEach(eye=>{

eye.style.height="5px";

});

statusText.innerHTML=
"Privacy Mode Activated";

});

password.addEventListener("blur",()=>{

document.querySelectorAll(".eye")
.forEach(eye=>{

eye.style.height="25px";

});

statusText.innerHTML=
"Ready For Authentication";

});

function login(){

let user =
document.getElementById("username").value;

let pass =
document.getElementById("password").value;

if(user==="hariom" && pass==="1234"){

statusText.innerHTML =
"🧠 Identity Verified";

document.querySelector(".robot")
.classList.add("scan");

setTimeout(()=>{
statusText.innerHTML =
"🚀 Access Granted";

document.querySelector(".robot")
.classList.remove("scane")

},1500);

}
else{

statusText.innerHTML =
"⚠️ Threat Detected";

document.querySelector(".robot")
.classList.add("scan");

setTimeout(()=>{
statusText.innerHTML =
"❌ Authentication Failed";

document.querySelector(".robot")
.classList.remove("scan");

},1500);

}

}
document.addEventListener("mousemove", (e) => {

const eyes = document.querySelectorAll(".eye");

eyes.forEach(eye => {

const rect = eye.getBoundingClientRect();

const eyeX = rect.left + rect.width / 2;
const eyeY = rect.top + rect.height / 2;

const angle = Math.atan2(
e.clientY - eyeY,
e.clientX - eyeX
);

const moveX = Math.cos(angle) * 5;
const moveY = Math.sin(angle) * 5;

eye.style. transform =
`translate(${moveX}px, ${moveY}px)`;

});

});

const messages = [
"Initializing Neural Network...",
"Loading AI Engine...",
"Scanning User Behaviour...",
"Authentication Ready..."
];

let index = 0;

setInterval(() => {

document.getElementById("typing").innerHTML =
messages[index];

index++;

if(index >= messages.length){
index = 0;
}

},2500);
// Neural Network Background

const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i = 0; i < 80; i++){

particles.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height,
vx: (Math.random() - 0.5) * 1,
vy: (Math.random() - 0.5) * 1

});

}

function animate(){

ctx.clearRect(0, 0, canvas.width, canvas.height);

particles.forEach(p => {

p.x += p.vx;
p.y += p.vy;

if(p.x < 0 || p.x > canvas.width) p.vx *= -1;
if(p.y < 0 || p.y > canvas.height) p.vy *= -1;

ctx.beginPath();
ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
ctx.fillStyle = "cyan";
ctx.fill();

particles.forEach(q => {

let dist = Math.hypot(
p.x - q.x,
p.y - q.y
);

if(dist < 120){

ctx.beginPath();
ctx.moveTo(p.x, p.y);
ctx.lineTo(q.x, q.y);
ctx.strokeStyle =
"rgba(0,255,255,0.15)";
ctx.stroke();

}

});

});

requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize", () => {

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

});

const voiceBtn = document.getElementById("voice-btn");

voiceBtn.addEventListener("click", () => {

const recognition =
new (window.SpeechRecognition ||
window.webkitSpeechRecognition)();

recognition.lang = "hi-In";

statusText.innerHTML =
"🎤 Listening...";

recognition.start();

recognition.onresult = (event) => {

const speech =
event.results[0][0].transcript;

document.getElementById("username").value =
speech;

statusText.innerHTML =
"🧠 Voice Captured";

document.getElementById("ai-status").innerHTML =
"Voice Authentication Ready";

};

recognition.onerror = (event) => {

console.log(event.error);

statusText.innerHTML =
"❌ Voice Error: " + event.error;

};

});