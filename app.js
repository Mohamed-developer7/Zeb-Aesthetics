(function(){
var lv=document.getElementById('live');if(lv){try{var hr=+new Intl.DateTimeFormat('en-GB',{hour:'numeric',hour12:false,timeZone:'Asia/Karachi'}).format(new Date());var op=hr>=11&&hr<22;lv.className='live '+(op?'on':'off');lv.innerHTML='<i></i>'+(op?'Open now \u00b7 until 10 PM':'Closed now \u00b7 opens 11 AM');lv.hidden=false}catch(e){}}
document.documentElement.classList.add('js');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.sec .wrap>*,.cta .wrap>*,.rows .row,.why>div').forEach(function(n){n.classList.add('rv');io.observe(n)})}
var b=document.querySelector('.mb'),l=document.getElementById('nl');
if(b){b.onclick=function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){l.classList.remove('open');b.setAttribute('aria-expanded',false)}})}
if(location.hash){var d=document.querySelector('details'+location.hash);if(d)d.open=true}
var pm=document.querySelector('meta[name=zeb-photos]');if(pm&&pm.content==='on')document.querySelectorAll('[data-img]').forEach(function(n){var u='ph-'+n.dataset.img,i=new Image();i.onload=function(){n.style.setProperty('--bg','url('+u+')');n.classList.add('ph-on')};i.src=u});
var f=document.getElementById('f');if(!f)return;
var $=function(s){return document.querySelector(s)},tm=$('#tm');
for(var h=11;h<22;h++)['00','30'].forEach(function(m){var t=((h%12)||12)+':'+m+' '+(h<12?'AM':'PM');tm.add(new Option(t,t))});
$('#dt').min=new Date().toISOString().slice(0,10);
f.onsubmit=function(e){e.preventDefault();var m=$('#msg'),v=function(i){return $(i).value.trim()};
if(!v('#svc')||!v('#nm')||!v('#dt')||!v('#tm')){m.className='err';m.textContent='Please complete every field.';return}
if(!/^[+0-9][0-9\s-]{9,15}$/.test(v('#ph'))){m.className='err';m.textContent='Enter a valid phone number, for example 0333 5567458.';return}
var t='Hello ZEB Dental & Aesthetic Studio, I would like to request an appointment.\nService: '+v('#svc')+'\nName: '+v('#nm')+'\nPhone: '+v('#ph')+'\nPreferred date: '+v('#dt')+'\nPreferred time: '+v('#tm');
window.open('https://wa.me/923335567458?text='+encodeURIComponent(t),'_blank','noopener');
m.className='ok';m.textContent='Your request is ready in WhatsApp. Press send there. We will reply to confirm your time.'}
})();
