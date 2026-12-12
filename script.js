var KEY='tousi111resume';
var sample={name:'Alex Carter',title:'Frontend Developer',email:'alex@example.com',phone:'+91 90000 00000',city:'Bengaluru, India',
summary:'Developer with experience building responsive websites and small web tools. Focused on clean code, accessibility, and shipping on time.',
skills:'JavaScript:85, HTML/CSS:90, Python:70, Git:75',
exp:[{role:'Frontend Developer',org:'Sample Studio',period:'2023 — Present',desc:'Built client websites and dashboards.'},{role:'Web Intern',org:'Example Labs',period:'2022 — 2023',desc:'Fixed UI bugs and wrote documentation.'}],
edu:[{role:'B.Sc. Computer Science',org:'Sample University',period:'2019 — 2022',desc:'Graduated with distinction.'}]};
var data;
try{data=JSON.parse(localStorage.getItem(KEY))||JSON.parse(JSON.stringify(sample))}catch(e){data=JSON.parse(JSON.stringify(sample))}
function $(id){return document.getElementById(id)}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function entryEditor(listName,i,it){
 return '<div class="item"><label>Title / Degree</label><input data-list="'+listName+'" data-i="'+i+'" data-f="role" value="'+esc(it.role)+'">'+
 '<label>Organisation</label><input data-list="'+listName+'" data-i="'+i+'" data-f="org" value="'+esc(it.org)+'">'+
 '<label>Period</label><input data-list="'+listName+'" data-i="'+i+'" data-f="period" value="'+esc(it.period)+'">'+
 '<label>Description</label><textarea rows="2" data-list="'+listName+'" data-i="'+i+'" data-f="desc">'+esc(it.desc)+'</textarea>'+
 '<button class="danger" data-del="'+listName+'" data-i="'+i+'">Remove</button></div>';
}
function renderEditors(){
 ['name','title','email','phone','city','summary','skills'].forEach(function(f){$(f).value=data[f]||''});
 $('expList').innerHTML=data.exp.map(function(it,i){return entryEditor('exp',i,it)}).join('')||'<p>No experience yet.</p>';
 $('eduList').innerHTML=data.edu.map(function(it,i){return entryEditor('edu',i,it)}).join('')||'<p>No education yet.</p>';
 document.querySelectorAll('[data-list]').forEach(function(el){el.addEventListener('input',function(){data[el.dataset.list][+el.dataset.i][el.dataset.f]=el.value;save();renderPreview()})});
 document.querySelectorAll('[data-del]').forEach(function(b){b.addEventListener('click',function(){data[b.dataset.del].splice(+b.dataset.i,1);save();renderEditors();renderPreview()})});
}
function parseSkills(){
 return (data.skills||'').split(',').map(function(s){var p=s.split(':');var lvl=parseInt(p[1],10);if(isNaN(lvl))lvl=50;lvl=Math.max(0,Math.min(100,lvl));return{name:(p[0]||'').trim(),lvl:lvl}}).filter(function(s){return s.name});
}
function section(title,items){
 if(!items.length)return '';
 return '<h3>'+title+'</h3>'+items.map(function(it){return '<div class="entry"><b>'+esc(it.role)+'</b> — '+esc(it.org)+'<div class="meta">'+esc(it.period)+'</div><p>'+esc(it.desc)+'</p></div>'}).join('');
}
function renderPreview(){
 var contact=[data.email,data.phone,data.city].filter(Boolean).map(esc).join(' · ');
 var skills=parseSkills().map(function(s){return '<div class="skill"><span>'+esc(s.name)+'</span><div class="bar"><i style="width:'+s.lvl+'%"></i></div><span>'+s.lvl+'%</span></div>'}).join('');
 $('preview').innerHTML='<h2>'+esc(data.name||'Your Name')+'</h2><div class="role">'+esc(data.title)+'</div><p class="contact">'+contact+'</p>'+
 (data.summary?'<h3>Summary</h3><p>'+esc(data.summary)+'</p>':'')+
 (skills?'<h3>Skills</h3>'+skills:'')+section('Experience',data.exp)+section('Education',data.edu);
}
function validate(){
 if(!data.name.trim())return 'Name is required.';
 if(data.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return 'Email looks invalid.';
 return '';
}
function save(){var e=validate();$('msg').textContent=e||'Autosaved locally.';$('msg').className='msg'+(e?' err':'');localStorage.setItem(KEY,JSON.stringify(data))}
['name','title','email','phone','city','summary','skills'].forEach(function(f){$(f).addEventListener('input',function(){data[f]=$(f).value;save();renderPreview()})});
$('addExp').onclick=function(){data.exp.push({role:'New Role',org:'Organisation',period:'',desc:''});save();renderEditors();renderPreview()};
$('addEdu').onclick=function(){data.edu.push({role:'New Degree',org:'Institution',period:'',desc:''});save();renderEditors();renderPreview()};
$('printBtn').onclick=function(){var e=validate();if(e){alert(e);return}window.print()};
$('resetBtn').onclick=function(){if(confirm('Reset to sample resume? Your edits will be lost.')){data=JSON.parse(JSON.stringify(sample));save();renderEditors();renderPreview()}};
renderEditors();renderPreview();save();
