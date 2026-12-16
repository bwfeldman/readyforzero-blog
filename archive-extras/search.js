(function(){
var q=document.getElementById('bf-q'),me=document.getElementById('bf-me'),out=document.getElementById('bf-results'),st=document.getElementById('bf-status');
var P=new URLSearchParams(location.search);q.value=P.get('q')||P.get('s')||'';if(P.get('me'))me.checked=true;
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function run(){var t=q.value.trim().toLowerCase(),w=t.split(/\s+/).filter(Boolean),r=[];
 if(!w.length&&!me.checked){out.innerHTML='';st.textContent=window.RFZ_INDEX.length+' posts in the archive. Type to search.';return}
 window.RFZ_INDEX.forEach(function(p){if(me.checked&&!p.m)return;var h=(p.t+' '+p.e+' '+p.a+' '+p.c.join(' ')).toLowerCase();
  if(w.every(function(x){return h.indexOf(x)>=0})){var s=0;w.forEach(function(x){if(p.t.toLowerCase().indexOf(x)>=0)s+=5});r.push([s,p])}});
 r.sort(function(a,b){return b[0]-a[0]||(a[1].d<b[1].d?1:-1)});
 st.textContent=r.length+' result'+(r.length==1?'':'s');
 out.innerHTML=r.slice(0,200).map(function(x){var p=x[1];return '<li class="'+(p.m?'mine':'')+'"><h3><a href="../'+p.s+'/index.html">'+esc(p.t)+'</a></h3><div class="bf-meta">'+p.d+' &middot; '+esc(p.a)+(p.c.length?' &middot; '+esc(p.c.join(', ')):'')+'</div><p>'+esc(p.e)+'</p></li>'}).join('');}
q.addEventListener('input',run);me.addEventListener('change',run);run();})();
