(function(){
var $=function(q){return document.querySelectorAll(q)},G=function(i){return document.getElementById(i)};
var t='';for(var i=0;i<8;i++)t+='Learn together  /  Teach  /  Connect  /  Grow  /  ';G('mqt').textContent=t+t;
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';io.observe(el)});
var co=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting)return;var el=x.target,to=+el.dataset.c,s=el.dataset.s,st=null;
function f(ts){st=st||ts;var p=Math.min((ts-st)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f);co.unobserve(el)})},{threshold:.6});
$('[data-c]').forEach(function(el){co.observe(el)});
var bar=G('bar'),nav=G('nav'),fcs=$('.fc'),sbs=$('.sb'),jps=$('.jp'),segs=$('#seg i'),last=0,cur=-1;
function onS(){var y=window.scrollY||document.documentElement.scrollTop,h=document.documentElement.scrollHeight-innerHeight;
bar.style.width=(h>0?y/h*100:0)+'%';
nav.classList.toggle('hide',y>last&&y>140);last=y;
fcs.forEach(function(f){f.style.marginTop=(y*f.dataset.p)+'px'});
var mid=innerHeight*.5,best=0,bd=1e9;
sbs.forEach(function(b,i){var r=b.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=i}});
if(best!==cur){cur=best;sbs.forEach(function(b,i){b.classList.toggle('on',i===best)});jps.forEach(function(q,i){q.classList.toggle('on',i===best)});segs.forEach(function(g,i){g.classList.toggle('on',i<=best)})}}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){onS();tk=false})}},{passive:true});
addEventListener('resize',onS);onS();
var DB=G('db'),dvs=$('.dv'),dbs=$('.dsd button'),HD=[['Welcome back.','Here’s how your journey looks this week.'],['Meet your people.','Matched on what you teach and what you want to learn.'],['Study room.','Live with your peers. Stay focused together.'],['Your AI mentor.','Stuck? Ask. It nudges instead of just answering.']];
function cnt(el){var to=+el.dataset.n,st=null;function f(ts){st=st||ts;var p=Math.min((ts-st)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var H=[4,6,3.5,8,5,9,6.5];G('bars').innerHTML=H.map(function(h,i){return '<div'+(h==9?' class="top"':'')+'><em>'+h+'h</em><i data-h="'+h/9*100+'"></i></div>'}).join('');
var hm='';for(var i=0;i<84;i++){var r=(i*37+Math.floor(i/7)*11)%10,l=r>8?4:r>6?3:r>4?2:r>2?1:0;hm+='<i class="'+(l?'a'+l:'')+'" style="animation-delay:'+i*12+'ms"></i>'}G('hm').innerHTML=hm;
G('fl').innerHTML='<i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i>';
function play(){$('#db [data-n]').forEach(cnt);$('#bars i').forEach(function(b,i){b.style.height='0';setTimeout(function(){b.style.height=b.dataset.h+'%'},80+i*90)});var f=G('rf');f.style.strokeDashoffset=440;setTimeout(function(){f.style.strokeDashoffset=440*(1-.72)},100)}
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){play();o.disconnect()}},{threshold:.25}).observe(DB);
dbs.forEach(function(b){b.addEventListener('click',function(){var n=+b.dataset.v;dbs.forEach(function(x){x.classList.toggle('on',x===b)});dvs.forEach(function(v,i){v.classList.toggle('on',i===n)});G('dh').textContent=HD[n][0];G('dp').textContent=HD[n][1];if(n==0)play();if(n==1)meters()})});
var P=[['A','Aarav','Python','UI design','Tech',94],['M','Meera','UI design','Data science','Design',88],['R','Rohan','Maths','Public speaking','Math',81],['S','Sana','Public speaking','Python','Soft',77],['K','Kabir','Data structures','Figma','Tech',91],['N','Nisha','Figma','Statistics','Design',73]],cl=['','g','s'];
function meters(){setTimeout(function(){$('.mt i').forEach(function(m){m.style.width=m.dataset.w+'%'})},60)}
function draw(f){G('pg2').innerHTML=P.filter(function(p){return f=='all'||p[4]==f}).map(function(p,i){return '<div class="pc" style="animation-delay:'+i*70+'ms"><div class="pa '+cl[i%3]+'">'+p[0]+'</div><b>'+p[1]+'</b><p>Teaches '+p[2]+'<br>Wants '+p[3]+'</p><div class="mt"><i data-w="'+p[5]+'"></i></div><small>'+p[5]+'% MATCH</small><button>Connect</button></div>'}).join('');meters();
$('.pc button').forEach(function(b){b.addEventListener('click',function(){b.textContent='Request sent ✓';b.className='ok'})})}
draw('all');$('#flt button').forEach(function(b){b.addEventListener('click',function(){$('#flt button').forEach(function(x){x.classList.toggle('on',x===b)});draw(b.dataset.f)})});
var tl=$('#vt2 div'),sp=0;setInterval(function(){tl.forEach(function(t,i){t.classList.toggle('sp',i===sp)});sp=(sp+1)%4},1800);
var tv=G('tmv'),tbn=G('tmb'),sec=1500,iv=null;function fmt(){tv.textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')}
tbn.addEventListener('click',function(){if(iv){clearInterval(iv);iv=null;tbn.textContent='Resume'}else{tbn.textContent='Pause';iv=setInterval(function(){if(sec>0){sec--;fmt()}else{clearInterval(iv);iv=null;tbn.textContent='Done ✓'}},1000)}});
function add(box,cls,txt){var d=document.createElement('div');d.className='bub '+cls;d.textContent=txt;box.appendChild(d);box.scrollTop=box.scrollHeight;return d}
function send(inp,box,reply){var v=inp.value.trim();if(!v)return;inp.value='';add(box,'me',v);if(reply)reply(v)}
G('rsd').addEventListener('click',function(){send(G('rin'),G('rmsg'),function(){setTimeout(function(){add(G('rmsg'),'','Nice point, Aarav is typing an example…')},900)})});
G('rin').addEventListener('keydown',function(e){if(e.key==='Enter')G('rsd').click()});
var R=[[/recurs/i,'Trace factorial(3) by hand: 3×factorial(2), then 2×factorial(1), then the base case. Now explain it to a peer in your own words.'],[/quiz/i,'Quick one: what happens if a recursive function has no base case? (Hint: think about the call stack.)'],[/partner|peer|find/i,'Kabir (91% match) teaches data structures and wants Figma help. Want me to send a request?'],[/plan|week/i,'Mon/Wed: 1h Python with Aarav. Fri: teach a loops session. Sun: rest. That keeps your goal at 12.5 hrs.']];
function ask(v){add(G('amsg'),'me',v);var t=add(G('amsg'),'ai typ','');t.innerHTML='<span></span><span></span><span></span>';var a='Great question. Try breaking it into smaller steps, then teach it to a peer. Want a hint or a quiz?';R.forEach(function(r){if(r[0].test(v))a=r[1]});
setTimeout(function(){t.className='bub ai';t.textContent='';var i=0,tk=setInterval(function(){t.textContent=a.slice(0,++i);G('amsg').scrollTop=G('amsg').scrollHeight;if(i>=a.length)clearInterval(tk)},18)},900)}
$('#asg button').forEach(function(b){b.addEventListener('click',function(){ask(b.textContent)})});
G('asd').addEventListener('click',function(){var v=G('ain').value.trim();if(v){G('ain').value='';ask(v)}});G('ain').addEventListener('keydown',function(e){if(e.key==='Enter')G('asd').click()});
var wl=G('wl'),wm=G('wm');
wl.addEventListener('submit',function(e){e.preventDefault();var v=G('em').value.trim();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){wm.textContent='Please enter a valid email address.';return}
wm.textContent='You’re on the list. Welcome to the journey.';wl.reset()});
})();
