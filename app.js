const defaultData={groups:[
{name:'Gérant illégal',limit:1,description:'Direction des activités illégales.',items:[{name:'Bratva Volkov',taken:true,staffOnly:true}]},
{name:'Milice',limit:2,description:'Groupes possédant un territoire ou des îles.',items:[{name:'Cayo Périco',taken:true},{name:'Galapagos',taken:false}]},
{name:'Cartel',limit:3,description:'Groupes nombreux et armés, avec villa et territoires.',items:[{name:'Qualibat',taken:false},{name:'Kavara',taken:false},{name:'Trucrime',taken:false}]},
{name:'Organisation',limit:4,description:'Groupes avec une maison ou une villa comme territoire.',items:[{name:'Mendoza',taken:false},{name:'Triarka',taken:false},{name:'Maison Noir',taken:false},{name:'Brésiliens',taken:false}]},
{name:'MC',limit:3,description:'Groupes de taille moyenne avec un QG et une rue comme territoire.',items:[{name:'Lost MC',taken:false},{name:'Grim Reaper',taken:false},{name:'Blue Reaper',taken:false}]},
{name:'Gangs',limit:10,description:'Gangs et crews présents dans les quartiers de Los Santos.',items:[{name:'Gitan',taken:false},{name:'Vagos',taken:true},{name:'F4L',taken:false},{name:'Ballas',taken:true},{name:'Marabunta',taken:false},{name:'Pinky',taken:true},{name:'Oblocks',taken:false},{name:'Red of Street',taken:true},{name:'Aztecas',taken:false},{name:'Pirate Somalien',taken:false}]}
],reports:[
  {title:'Bienvenue sur DestinyFA',category:'Actualité',content:'Retrouve ici les groupes illégaux, les actualités officielles et les informations utiles pour trouver ta place dans Los Santos.',date:'2026-12-09'},
  {title:'Passage en Defcon 5',category:'Information',content:'Le passage en Defcon 5 rend les libertés illégales plus larges, à vous d’en profiter.',date:'2026-12-09'}
]};

const data=structuredClone(defaultData);
const $=s=>document.querySelector(s);
function escapeHtml(value=''){return String(value).replace(/[&<>\'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[c]))}
function renderGroups(){const el=$('#groupsContainer');el.innerHTML=data.groups.map((g,gi)=>{const taken=g.items.filter(i=>i.taken).length;return `<article class="group-card" style="--card-index:${gi}"><div class="group-card-head"><div><span class="category-kicker">FACTION ${String(gi+1).padStart(2,'0')}</span><h3>${escapeHtml(g.name)}</h3></div><span class="capacity"><b>${taken}</b> / ${g.limit}<small>occupées</small></span></div><p class="group-description">${escapeHtml(g.description)}</p><div class="group-list">${g.items.map(item=>`<div class="group-row"><span class="faction-symbol">${item.staffOnly?'✦':'◈'}</span><span class="faction-name">${escapeHtml(item.name)}${item.staffOnly?'<small class="staff-only">STAFF UNIQUEMENT</small>':''}</span><span class="availability ${item.taken?'taken':'available'}"><i></i>${item.taken?'Pris':'Disponible'}</span></div>`).join('')}</div></article>`}).join('')}
function renderReports(){const el=$('#reportsList');el.innerHTML=data.reports.length?data.reports.map((r,i)=>`<article class="report-card"><div class="report-top"><span class="report-category">${escapeHtml(r.category)}</span><span class="report-number">0${i+1}</span></div><h3>${escapeHtml(r.title)}</h3><p>${escapeHtml(r.content)}</p><div class="report-meta"><span>Équipe DestinyFA</span><span>${new Intl.DateTimeFormat('fr-FR',{day:'2-digit',month:'long',year:'numeric'}).format(new Date(r.date))}</span></div></article>`).join(''):'<div class="empty">Aucune actualité pour le moment.</div>'}
$('#mobileMenu').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open')}));
$('#year').textContent=new Date().getFullYear();renderGroups();renderReports();
