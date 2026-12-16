/* AHEAD interactive navigation, persistent appearance and local tools. */
(function(){
const root=document.documentElement;
const toggle=document.querySelector('[data-theme-toggle]');
function updateTheme(){const dark=root.dataset.theme==='dark';if(toggle){const label=dark?'☀ Světlý režim':'☾ Tmavý režim';toggle.querySelector('.theme-icon').textContent=dark?'☀':'☾';toggle.querySelector('.theme-label').textContent=dark?'Světlý režim':'Tmavý režim';toggle.setAttribute('aria-label',label);toggle.setAttribute('aria-pressed',String(dark));}}
if(toggle){toggle.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ahead-theme',root.dataset.theme)}catch(e){}updateTheme();});updateTheme();}
const menu=document.querySelector('[data-menu-toggle]'),nav=document.querySelector('#site-nav');
if(menu&&nav){nav.dataset.open='false';function setMenu(open){nav.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Zavřít':'Menu';}menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));}
const choices=[...document.querySelectorAll('[data-guide-choice]')],panels=[...document.querySelectorAll('[data-guide-panel]')];
if(choices.length&&panels.length){function select(key){if(!choices.some(b=>b.dataset.guideChoice===key))key=choices[0].dataset.guideChoice;choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.guideChoice===key)));panels.forEach(p=>p.hidden=p.dataset.guidePanel!==key);}
let key='skola';try{key=new URLSearchParams(location.search).get('cesta')||key}catch(e){}choices.forEach(b=>b.addEventListener('click',()=>select(b.dataset.guideChoice)));select(key);}
const price=document.querySelector('[data-course-price]'),grant=document.querySelector('[data-grant]'),own=document.querySelector('[data-own]');
if(price&&grant&&own){const fmt=new Intl.NumberFormat('cs-CZ',{maximumFractionDigits:0});function calculate(){const p=Math.max(0,Math.round(Number(price.value)||0)),s=Math.min(35000,Math.floor(p*.7673));grant.textContent=fmt.format(s)+' Kč';own.textContent=fmt.format(p-s)+' Kč';}price.addEventListener('input',calculate);calculate();}
})();
