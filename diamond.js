let players=JSON.parse(localStorage.getItem('players')||'[]');
let angle=0;
const canvas=document.getElementById('wheel');
const ctx=canvas.getContext('2d');

function save(){localStorage.setItem('players',JSON.stringify(players));}

function addPlayer(){
const name=document.getElementById('playerName').value.trim();
const bet=parseFloat(document.getElementById('betAmount').value);
if(!name||!bet)return alert('Enter name and bet');
players.push({name,bet});
save();
renderPlayers();drawWheel();updatePool();
}

function removePlayer(i){players.splice(i,1);save();renderPlayers();drawWheel();updatePool();}

function renderPlayers(){
const list=document.getElementById('playersList');
list.innerHTML='';
players.forEach((p,i)=>{
list.innerHTML+=`<div class='player'>${p.name} - ZMW ${p.bet} <span onclick='removePlayer(${i})'>✖</span></div>`;
});
}

function updatePool(){
const total=players.reduce((s,p)=>s+p.bet,0);
document.getElementById('pool').textContent=`Total Pool: ZMW ${total}`;
}

function drawWheel(){
ctx.clearRect(0,0,320,320);
if(players.length===0)return;
const arc=(2*Math.PI)/players.length;
players.forEach((p,i)=>{
ctx.beginPath();
ctx.fillStyle=`hsl(${i*360/players.length},70%,50%)`;
ctx.moveTo(160,160);
ctx.arc(160,160,160,i*arc,(i+1)*arc);
ctx.fill();
ctx.save();
ctx.translate(160,160);
ctx.rotate(i*arc+arc/2);
ctx.fillStyle="#fff";
ctx.fillText(p.name,70,0);
ctx.restore();
});
}

function startCountdown(){
if(players.length<5)return alert('Need at least 5 players');
let count=3;
const el=document.getElementById('countdown');
el.textContent=count;
const timer=setInterval(()=>{
count--;
el.textContent=count>0?count:'GO!';
if(count<0){clearInterval(timer);el.textContent='';spinWheel();}
},1000);
}

function spinWheel(){
document.getElementById('spinSound').play();
let spinTime=0,duration=4000,speed=Math.random()*15+10;
function animate(){
spinTime+=30;
if(spinTime>=duration){finish();return;}
angle+=speed*Math.PI/180;
speed*=0.98;
drawRotated();
requestAnimationFrame(animate);
}
function drawRotated(){
ctx.clearRect(0,0,320,320);
ctx.save();ctx.translate(160,160);ctx.rotate(angle);ctx.translate(-160,-160);drawWheel();ctx.restore();
}
function finish(){
const deg=angle*180/Math.PI;
const index=Math.floor((360-(deg%360))/(360/players.length));
const winner=players[index];
const total=players.reduce((s,p)=>s+p.bet,0);
document.getElementById('result').textContent=`🏆 ${winner.name} wins ZMW ${total}`;
document.getElementById('winSound').play();
confetti();
}
animate();
}

function confetti(){
for(let i=0;i<100;i++){
const div=document.createElement('div');
div.style.position='fixed';
div.style.width='5px';
div.style.height='5px';
div.style.background='hsl('+Math.random()*360+',100%,50%)';
div.style.top='0';
div.style.left=Math.random()*100+'%';
div.style.opacity=0.7;
div.style.transition='top 2s linear';
document.body.appendChild(div);
setTimeout(()=>div.style.top='100%',10);
setTimeout(()=>div.remove(),2000);
}
}

renderPlayers();drawWheel();updatePool();