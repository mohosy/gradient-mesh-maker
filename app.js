const ui=document.getElementById('ui');
const out=document.getElementById('out');
ui.innerHTML='<button id="gen">Random Gradient</button><button id="copy">Copy CSS</button>';
let css='';
function r(){return Math.floor(Math.random()*256)}
function gen(){const a=`rgb(${r()},${r()},${r()})`;const b=`rgb(${r()},${r()},${r()})`;const c=`rgb(${r()},${r()},${r()})`;const ang=Math.floor(Math.random()*360);css=`linear-gradient(${ang}deg, ${a}, ${b}, ${c})`;document.body.style.background=css;out.textContent=`background: ${css};`;}
ui.onclick=async(e)=>{if(e.target.id==='gen')gen();if(e.target.id==='copy'&&css){await navigator.clipboard?.writeText(`background: ${css};`)}};gen();
