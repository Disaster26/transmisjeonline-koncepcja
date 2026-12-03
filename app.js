// menu mobilne
(function(){
 var h=document.getElementById('hdr'),b=h.querySelector('.burger');
 b.addEventListener('click',function(){var o=h.classList.toggle('otwarte');b.setAttribute('aria-expanded',o)});
 h.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('otwarte');b.setAttribute('aria-expanded','false')})});
})();
// karuzela realizacji: strzałki + przeciąganie myszą
(function(){
 var k=document.getElementById('karuzela');if(!k)return;
 document.querySelectorAll('.strzalki button').forEach(function(btn){btn.addEventListener('click',function(){
  var el=k.querySelector('a');k.scrollBy({left:(el.offsetWidth+24)*btn.dataset.k,behavior:'smooth'})})});
 var x0,s0,ruch=false,wcis=false;
 k.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcis=true;ruch=false;x0=e.clientX;s0=k.scrollLeft});
 window.addEventListener('pointermove',function(e){if(!wcis)return;var d=e.clientX-x0;if(Math.abs(d)>5){ruch=true;k.classList.add('ciag')}if(ruch)k.scrollLeft=s0-d});
 window.addEventListener('pointerup',function(){if(!wcis)return;wcis=false;k.classList.remove('ciag')});
 k.addEventListener('click',function(e){if(ruch){e.preventDefault();ruch=false}},true);
 k.addEventListener('dragstart',function(e){e.preventDefault()});
})();
// formularz w podglądzie nie wysyła
(function(){
 var f=document.getElementById('formularz');if(!f)return;
 f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('f-info').textContent='To podgląd strony - na docelowej stronie formularz wyśle zapytanie do działu sprzedaży.'});
})();
