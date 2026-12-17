(function(){
var D=document,ls=window.localStorage;
var FOOT='<div class="in"><div><h4>Futbol<span style="color:#ff4d00">X</span></h4><p>Academia internacional de fútbol.</p></div>'+
'<div><h4>Contacto</h4><ul><li><a href="mailto:info@futbolx.example">info@futbolx.example</a></li><li><a href="tel:+34900000000">+34 900 000 000</a></li><li><a href="index.html#contacto">Formulario y mapa</a></li><li><a href="noticias.html">Noticias</a></li></ul></div>'+
'<div><h4>Legal</h4><ul><li><a href="aviso-legal.html">Aviso legal</a></li><li><a href="privacidad.html">Política de privacidad</a></li><li><a href="cookies.html">Política de cookies</a></li><li><a href="condiciones-venta.html">Condiciones de venta</a></li></ul></div>'+
'<div><h4>Síguenos</h4><ul><li><a href="https://www.instagram.com/" rel="noopener" target="_blank">Instagram</a></li><li><a href="https://x.com/" rel="noopener" target="_blank">X</a></li><li><a href="https://www.youtube.com/" rel="noopener" target="_blank">YouTube</a></li></ul></div></div>'+
'<p class="c">© 2026 FutbolX. Todos los derechos reservados.</p>';
var f=D.querySelector('footer');if(!f){f=D.createElement('footer');D.body.appendChild(f)}
f.className='sp-foot';f.innerHTML=FOOT;
// banner de cookies (permite rechazar)
if(!ls.getItem('fx_cookies')){var b=D.createElement('div');b.id='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
b.innerHTML='<p>Usamos cookies técnicas necesarias y, solo si las aceptas, cookies de analítica. Más info en la <a href="cookies.html">política de cookies</a>.</p><button class="btn-x alt" id="ckN">Rechazar</button><button class="btn-x" id="ckY">Aceptar</button>';
D.body.appendChild(b);b.style.display='flex';
function s(v){ls.setItem('fx_cookies',v);b.remove()}
D.getElementById('ckN').onclick=function(){s('rechazadas')};D.getElementById('ckY').onclick=function(){s('aceptadas')};}
// formulario de contacto: validacion + antispam + privacidad + mensaje
window.handleSubmit=function(e){e.preventDefault();var fm=e.target,st=fm.querySelector('.form-status');
if(!st){st=D.createElement('p');st.className='form-status';st.setAttribute('role','status');st.setAttribute('aria-live','polite');fm.appendChild(st)}
var hp=fm.querySelector('[name=website]');if(hp&&hp.value){return}
var t=Date.now()-(+fm.dataset.t||0);if(t<2500){st.textContent='Espera un momento y vuelve a enviar.';return}
var err=[];fm.querySelectorAll('input,select,textarea').forEach(function(i){if(i.name!=='website'&&i.required&&!i.checkValidity())err.push(i)});
if(err.length){st.textContent='Revisa los campos obligatorios: '+(err[0].name||err[0].id||'formulario')+'.';err[0].focus();return}
var ep=fm.dataset.endpoint;var data=new FormData(fm);
function ok(){st.textContent='¡Gracias! Hemos recibido tu mensaje y te responderemos en menos de 24 horas.';fm.reset()}
if(!ep){st.textContent='Falta configurar el servicio de envío (data-endpoint del formulario).';return}
fetch(ep,{method:'POST',body:data,headers:{Accept:'application/json'}}).then(function(r){r.ok?ok():st.textContent='No se pudo enviar. Inténtalo de nuevo.'}).catch(function(){st.textContent='Error de red. Inténtalo de nuevo.'})};
var cf=D.getElementById('contactForm');if(cf)cf.dataset.t=Date.now();
})();