'use strict';
document.querySelectorAll('.btn-sub').forEach(function(b){
  var m=document.getElementById(b.getAttribute('aria-controls'));
  b.addEventListener('click',function(){var a=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!a));m.hidden=a;});
  b.parentElement.addEventListener('keydown',function(e){if(e.key==='Escape'){b.setAttribute('aria-expanded','false');m.hidden=true;b.focus();}});
});
(function(){var c=document.querySelector('.carrusel');if(!c)return;var ops=c.querySelectorAll('.opinion'),i=0,t,
  ms=parseInt(c.dataset.intervalo,10);function sig(){ops[i].hidden=true;i=(i+1)%ops.length;ops[i].hidden=false;}
  t=setInterval(sig,ms);var p=document.querySelector('.btn-pausa');
  if(p){p.addEventListener('click',function(){var on=p.getAttribute('aria-pressed')==='true';
    if(on){t=setInterval(sig,ms);p.textContent='Pausar opiniones';}else{clearInterval(t);p.textContent='Reanudar opiniones';}
    p.setAttribute('aria-pressed',String(!on));});}})();
(function(){var r=document.getElementById('presupuesto'),o=document.getElementById('out-pres');if(r)r.addEventListener('input',function(){o.textContent=r.value+' €';});})();
document.querySelector('.formulario').addEventListener('submit',function(e){e.preventDefault();var ok=true;
  this.querySelectorAll('[required]').forEach(function(c){var v=c.type==='checkbox'?c.checked:c.value.trim();c.classList.toggle('invalido',!v);if(!v)ok=false;});
  if(ok){this.querySelector('.estado').textContent='Solicitud enviada. Te llamaremos pronto.';this.reset();}else{this.querySelector('.estado').textContent='Por favor, completa todos los campos.';}
});
setInterval(function(){var f=document.querySelector('.formulario');if(f)f.reset();},90000);
(function(){var b=document.querySelector('.abrir-nl'),d=document.querySelector('dialog.modal');if(b&&d)b.addEventListener('click',function(){d.showModal();});})();
