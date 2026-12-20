(function(){
var b=document.getElementById('mt'),u=document.getElementById('mu');
function cl(){if(u){u.classList.remove('open');b.setAttribute('aria-expanded',false)}}
if(b)b.onclick=function(){var o=u.classList.toggle('open');b.setAttribute('aria-expanded',o)};
document.addEventListener('click',function(e){if(b&&!b.contains(e.target)&&!u.contains(e.target))cl()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')cl()});
var f=document.getElementById('cf'),s=document.getElementById('fs');
if(f&&window.fetch)f.addEventListener('submit',function(e){
 e.preventDefault();s.textContent='Sending...';
 fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
 .then(function(r){return r.json()})
 .then(function(d){if(d.ok){s.textContent='Thank you. Your enquiry has been sent. We will get back to you shortly.';f.reset()}else{throw 0}})
 .catch(function(){s.textContent='Sorry, the message could not be sent. Please call 7975985695 or email vvrenterprisess@gmail.com.'});
});
})();
