/* Homepage only: sticky header state, scroll reveal, gallery lightbox. No dependencies. */
(function(){
var h=document.querySelector('header');
function sc(){if(h)h.classList.toggle('sc',window.scrollY>8)}
sc();window.addEventListener('scroll',sc,{passive:true});

var rv=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
 rv.forEach(function(el){io.observe(el)});
}else rv.forEach(function(el){el.classList.add('in')});

var imgs=[].slice.call(document.querySelectorAll('.gal img'));
if(!imgs.length||typeof HTMLDialogElement==='undefined')return;
var d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','Photo viewer');
d.innerHTML='<img alt=""><button class="x" aria-label="Close">&times;</button><button class="pv" aria-label="Previous photo">&#8249;</button><button class="nx" aria-label="Next photo">&#8250;</button><div class="ct"></div>';
document.body.appendChild(d);
var im=d.querySelector('img'),ct=d.querySelector('.ct'),i=0,sx=0;
function show(n){i=(n+imgs.length)%imgs.length;im.src=imgs[i].currentSrc||imgs[i].src;im.alt=imgs[i].alt;ct.textContent=(i+1)+' / '+imgs.length}
function open(n){show(n);d.showModal()}
imgs.forEach(function(g,n){
 g.tabIndex=0;g.setAttribute('role','button');
 g.addEventListener('click',function(){open(n)});
 g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(n)}});
});
d.querySelector('.x').onclick=function(){d.close()};
d.querySelector('.pv').onclick=function(){show(i-1)};
d.querySelector('.nx').onclick=function(){show(i+1)};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
d.addEventListener('touchstart',function(e){sx=e.changedTouches[0].clientX},{passive:true});
d.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))},{passive:true});
})();
