/* Projects page: each table has its own sector filter. No dependencies. */
(function(){
[].forEach.call(document.querySelectorAll('.fl'),function(box){
var tbl=box.nextElementSibling;if(!tbl)return;
var rows=[].slice.call(tbl.querySelectorAll('tbody tr'));
box.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;
 [].forEach.call(box.children,function(x){x.classList.toggle('on',x===b)});
 var re=b.dataset.f?new RegExp(b.dataset.f,'i'):null;
 rows.forEach(function(r){r.hidden=!!re&&!re.test(r.cells[3].textContent)});
});
});
})();
