(function(){
var D=window.BF_POSTS,$=function(i){return document.getElementById(i)},q=$('bf-pq'),cat=$('bf-pcat'),yr=$('bf-pyear'),g=$('bf-pguest'),so=$('bf-psort'),out=$('bf-plist'),st=$('bf-pstatus');
var cats={},yrs={};D.forEach(function(p){p.c.forEach(function(c){cats[c]=(cats[c]||0)+1});yrs[p.d.slice(0,4)]=(yrs[p.d.slice(0,4)]||0)+1});
Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).forEach(function(c){cat.add(new Option(c+' ('+cats[c]+')',c))});
Object.keys(yrs).sort().reverse().forEach(function(y){yr.add(new Option(y+' ('+yrs[y]+')',y))});
var M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function run(){var t=q.value.trim().toLowerCase();
 var r=D.filter(function(p){return (!cat.value||p.c.indexOf(cat.value)>=0)&&(!yr.value||p.d.slice(0,4)==yr.value)&&(g.checked||!p.g)&&(!t||(p.t+' '+p.e).toLowerCase().indexOf(t)>=0)});
 if(so.value=='old')r=r.slice().reverse();if(so.value=='comments')r=r.slice().sort(function(a,b){return b.n-a.n});
 st.textContent=r.length+' of '+D.length+' posts';var last='',h='';
 r.forEach(function(p){var y=p.d.slice(0,4);if(so.value!='comments'&&y!=last){h+='<h2 class="bf-yearhead">'+y+'</h2>';last=y}
  h+='<div class="bf-card">'+(p.th?'<a href="../'+p.s+'/index.html"><img loading="lazy" src="../'+esc(p.th)+'" alt=""></a>':'')+'<div><h3><a href="../'+p.s+'/index.html">'+esc(p.t)+'</a></h3><div class="bf-meta">'+(+p.d.slice(8))+' '+M[+p.d.slice(5,7)-1]+' '+y+' &middot; '+p.n+' comment'+(p.n==1?'':'s')+' &middot; ~'+Math.round(p.w/50)*50+' words</div><p>'+esc(p.e)+'</p><div>'+p.c.map(function(c){return '<span class="bf-tag">'+esc(c)+'</span>'}).join('')+(p.g?'<span class="bf-tag g">Guest post by '+esc(p.g)+'</span>':'')+'</div></div></div>'});
 out.innerHTML=h;}
[q,cat,yr,g,so].forEach(function(e){e.addEventListener('input',run);e.addEventListener('change',run)});run();})();
