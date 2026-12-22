const $=id=>document.getElementById(id);
const routes=[
 {site:'A',km:'700',steps:[109,371,93,91],reason:'The first cargo cutoff was only 60 minutes after release. The planning rule requires at least 90 minutes, so A had to wait for the next flight. B delivered 4 hours and 11 minutes earlier.'},
 {site:'B',km:'1,600',steps:[79,101,168,65],reason:'The carrier accepted the case after 79 minutes, with 41 minutes to spare before the cutoff. The flight had cargo space. B delivered 4 hours and 11 minutes ahead of A.'},
 {site:'C',km:'2,200',steps:[82,518,218,51],reason:'The first flight had no cargo space. The next available departure was ten hours after release, already beyond the delivery deadline. B was the only warehouse to deliver on time.'}
];
const minutes=n=>Math.floor(n/60)+'h '+String(n%60).padStart(2,'0')+'m';
const sum=r=>r.steps.reduce((a,b)=>a+b,0);
const names=['Handling','Waiting for departure','Flight','Final delivery'];
const choices=routes.map((r,k)=>{
 const el=document.createElement('button');
 el.innerHTML='<svg><use href="#box"/></svg><div><strong>Warehouse '+r.site+'</strong><span>'+r.km+' km away</span></div><i></i>';
 el.setAttribute('aria-pressed','false');
 el.onclick=()=>choose(k);
 $('choices').append(el);
 return el;
});
function choose(k){
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 const r=routes[k], delta=sum(r)-480;
 $('status').textContent='Warehouse '+r.site+' · '+minutes(sum(r))+' · '+minutes(Math.abs(delta))+(delta>0?' late':' early');
 $('reason').textContent=r.reason;
 $('chart').innerHTML=routes.map((d,i)=>'<div class="route '+(k===i?'selected':'')+'"><span>Warehouse '+d.site+'</span><div class="bar">'+d.steps.map((n,j)=>'<i style="width:'+n/9+'%" title="'+names[j]+' · '+minutes(n)+'"></i>').join('')+'</div><strong>'+minutes(sum(d))+'</strong></div>').join('');
 $('replay').hidden=false;
 if($('replay').getBoundingClientRect().bottom>innerHeight)$('replay').scrollIntoView({block:'nearest'});
}
$('reset').onclick=()=>{choices.forEach(b=>b.setAttribute('aria-pressed','false'));$('replay').hidden=true;choices[0].focus({preventScroll:true});$('decision').scrollIntoView()};
const policies=['Nearest stock','Flight-aware','Shorter queue','Combined'];
const series=[
 [[629.2,569.9,619.9,558.1],650,3,'71.1 min','Average time saved per order by combining flight-aware selection with a shorter queue. The 95% bootstrap confidence interval was 61.3 to 81.2 minutes.'],
 [[64.25,72.25,65.42,73.75],100,3,'114 more','Orders delivered on time with the combined strategy. Of 1,200 orders, 885 arrived on time compared with 771 under the nearest-stock rule.'],
 [[45,51,25,32],60,2,'20 fewer','Missed cargo cutoffs with the shorter queue alone, compared with nearest stock. Catching a planned flight still leaves the final delivery to complete.']
];
const buttons=[...document.querySelectorAll('.metrics button')];
function compare(k){
 buttons.forEach((el,i)=>el.setAttribute('aria-pressed',k===i));
 let [vals,cap,best,figure,description]=series[k];
 $('comparison').innerHTML=vals.map((n,i)=>'<div class="result '+(i===best?'best':'')+'"><span>'+policies[i]+'</span><div class="track"><div style="width:'+100*n/cap+'%"></div></div><b>'+n+[' min','%',''][k]+'</b></div>').join('');
 $('number').textContent=figure;$('conclusion').textContent=description;
}
buttons.forEach((el,i)=>el.onclick=()=>compare(i));compare(0);
const toggle=open=>{$('menu').setAttribute('aria-expanded',open);$('links').classList.toggle('open',open)};
$('menu').onclick=()=>toggle(!$('links').classList.contains('open'));
$('links').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)});
