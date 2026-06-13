const screens=['welcome','puzzle','quiz','letter','proposal'];
function show(id){
screens.forEach(s=>document.getElementById(s).classList.remove('active'));
document.getElementById(id).classList.add('active');
}

for(let i=0;i<25;i++){
 const h=document.createElement('div');
 h.className='heart';
 h.innerHTML='❤️';
 h.style.left=Math.random()*100+'vw';
 h.style.animationDelay=Math.random()*8+'s';
 document.getElementById('hearts').appendChild(h);
}

let board=[1,2,3,4,5,6,7,8,0];
function shuffle(){
 for(let i=0;i<100;i++){
   let a=Math.floor(Math.random()*9);
   let b=Math.floor(Math.random()*9);
   [board[a],board[b]]=[board[b],board[a]];
 }
 draw();
}
function draw(){
 const g=document.getElementById('puzzleGrid');
 g.innerHTML='';
 board.forEach((n,i)=>{
   const d=document.createElement('div');
   d.className='tile'+(n===0?' empty':'');
   d.textContent=n===0?'':n;
   d.onclick=()=>move(i);
   g.appendChild(d);
 });
 if(JSON.stringify(board)==JSON.stringify([1,2,3,4,5,6,7,8,0])){
   setTimeout(startQuiz,500);
 }
}
function move(i){
 let e=board.indexOf(0);
 let ok=[e-1,e+1,e-3,e+3];
 if(ok.includes(i)){
   [board[i],board[e]]=[board[e],board[i]];
   draw();
 }
}
function showPuzzle(){show('puzzle');shuffle();}

const quiz=[
{q:'Who made this website?',a:'Moumene',o:['Ali','Moumene','Nobody']},
{q:'Who is this adventure for?',a:'Selso',o:['Everyone','Selso','Nobody']}
];
let qi=0;
function startQuiz(){show('quiz');renderQuiz();}
function renderQuiz(){
 let q=quiz[qi];
 let html='<h3>'+q.q+'</h3>';
 q.o.forEach(x=>html+=`<button onclick="answer('${x}')">${x}</button><br>`);
 document.getElementById('quizBox').innerHTML=html;
}
function answer(x){
 if(x===quiz[qi].a){
   qi++;
   if(qi>=quiz.length){startLetter();}
   else renderQuiz();
 }
}

const letter=`Dear Selso,

Every day with you feels like discovering a beautiful new chapter.

Among all the people I could have met, fate guided me to you.

This little website is not just code.
It is a collection of feelings made especially for you.

You are my happiness, my favorite person, and the one I want beside me in every future version of my life.

With all my heart,

Moumene ❤️`;

function startLetter(){
 show('letter');
 let i=0;
 let box=document.getElementById('typewriter');
 box.innerHTML='';
 let t=setInterval(()=>{
   box.innerHTML+=letter.charAt(i);
   i++;
   if(i>=letter.length) clearInterval(t);
 },35);
}

function showProposal(){show('proposal');}
function accepted(){
 document.querySelector('#proposal h2').innerHTML='Proposal Accepted ❤️<br>Forever Begins Today ✨';
}