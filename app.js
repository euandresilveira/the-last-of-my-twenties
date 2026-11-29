(() => {
 'use strict';
 const $ = id => document.getElementById(id), nav = $('navigation'), toggle = document.querySelector('.menu-toggle');
 function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
 toggle.addEventListener('click',()=>{toggle.setAttribute('aria-expanded',String(nav.classList.toggle('open')));});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
 const start=Date.parse('2026-12-04T17:00:00-03:00'),end=Date.parse('2026-12-06T12:00:00-03:00');
 let timer;
 function tick(){const now=Date.now();if(now>=start){$('count-note').textContent=now<end?'O nosso final de semana começou!':'Um final de semana para guardar na memória.';$('countdown').hidden=true;if(now>=end&&timer)clearInterval(timer);return;}
 const t=Math.max(0,Math.floor((start-now)/1000)),values=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(values[i]).padStart(2,'0'));}
 tick();if(Date.now()<end)timer=setInterval(tick,1000);
 const checks=[...$('packing-list').querySelectorAll('input[type=checkbox]')],key='coolkid-weekend-2026-packing-v1';let saved=[];
 try{const s=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(s))saved=s;}catch(_){}
 checks.forEach(c=>{c.checked=saved.includes(c.value);c.addEventListener('change',updatePacking);});
 function updatePacking(){const selected=checks.filter(c=>c.checked).map(c=>c.value);$('pack-status').textContent=`${selected.length} de ${checks.length} itens`;$('pack-progress').max=checks.length;$('pack-progress').value=selected.length;try{localStorage.setItem(key,JSON.stringify(selected));}catch(_){}}
 $('reset-packing').addEventListener('click',()=>{checks.forEach(c=>c.checked=false);updatePacking();});updatePacking();
 const config=window.WEEKEND_CONFIG||{};
 function showText(id,value){if(typeof value==='string'&&value.trim()){$(id).textContent=value.trim();$(id).hidden=false;return true;}return false;}
 function showLink(id,value){if(!value)return false;try{const u=new URL(value);if(!['https:','http:'].includes(u.protocol))return false;const a=$(id);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';a.hidden=false;return true;}catch(_){return false;}}
 showText('venue-name',config.venueName);const address=showText('venue-address',config.address),directions=showText('venue-directions',config.directions),maps=showLink('maps-link',config.mapsUrl),waze=showLink('waze-link',config.wazeUrl);if(address||directions||maps||waze)$('venue-fallback').hidden=true;
 const playlist=showLink('playlist-link',config.playlistUrl),album=showLink('album-link',config.albumUrl);if(playlist||album)$('extras').hidden=false;
})();
