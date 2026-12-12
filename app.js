const examples=[
{sender:'Manege De Eik',initial:'M',subject:'Bestelling en beschikbaarheid',snippet:'Goedemiddag, wij hebben interesse in een nieuwe bestelling…',date:'10:42',folder:'inbox',unread:true,star:false},
{sender:'TransIP',initial:'T',subject:'Je maandelijkse factuur staat klaar',snippet:'Je factuur voor de hosting- en e-maildiensten is beschikbaar…',date:'Gisteren',folder:'inbox',unread:true,star:true},
{sender:'Marina',initial:'M',subject:'Even afstemmen over zaterdag',snippet:'Zullen we de voorraad en de standindeling nog even doornemen?',date:'Gisteren',folder:'inbox',unread:true,star:false},
{sender:'Leverancier Paardensport',initial:'L',subject:'Prijslijst voorjaar 2027',snippet:'In de bijlage vind je onze bijgewerkte prijslijst voor komend seizoen.',date:'Do 10 dec',folder:'inbox',unread:false,star:false},
{sender:'Bol.com',initial:'B',subject:'Je verkoopaccount: update',snippet:'Er staat een nieuw bericht klaar in je verkoopaccount.',date:'Wo 9 dec',folder:'inbox',unread:false,star:false},
{sender:'Klantenservice',initial:'K',subject:'Re: Vraag over Wish Equestrian shampoo',snippet:'Bedankt voor je bericht. Hierbij de aanvullende informatie…',date:'Di 8 dec',folder:'inbox',unread:false,star:false}
];
let folder='inbox';
const titles={inbox:'Postvak IN',starred:'Met ster',sent:'Verzonden',drafts:'Concepten',archive:'Archief',spam:'Spam',trash:'Prullenbak'};
function render(){const q=document.querySelector('#search').value.toLowerCase();let rows=examples.filter(m=>(folder==='starred'?m.star:m.folder===folder)&&(`${m.sender} ${m.subject} ${m.snippet}`).toLowerCase().includes(q));document.querySelector('#folderTitle').textContent=titles[folder];document.querySelector('#mailList').innerHTML=rows.map((m,i)=>`<div class="mail-row ${m.unread?'unread':''}"><input type="checkbox" aria-label="Selecteer bericht"><span class="star ${m.star?'on':''}" data-star="${examples.indexOf(m)}">★</span><span class="sender-avatar">${m.initial}</span><div class="preview"><div class="sender">${m.sender}</div><div class="subject">${m.subject}</div><div class="snippet">${m.snippet}</div></div><div class="mail-date">${m.date}</div></div>`).join('');document.querySelector('#empty').hidden=rows.length>0;}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.nav').forEach(x=>x.classList.remove('active'));b.classList.add('active');folder=b.dataset.folder;render()}));
document.querySelector('#search').addEventListener('input',render);
document.querySelector('#selectAll').addEventListener('change',e=>document.querySelectorAll('.mail-row input').forEach(c=>c.checked=e.target.checked));
document.querySelector('#markRead').addEventListener('click',()=>{document.querySelectorAll('.mail-row').forEach(r=>r.classList.remove('unread'))});
document.querySelector('#refresh').addEventListener('click',()=>{render();document.querySelector('#refresh').textContent='✓';setTimeout(()=>document.querySelector('#refresh').textContent='↻',900)});
document.querySelector('#mailList').addEventListener('click',e=>{const s=e.target.closest('[data-star]');if(s){const m=examples[Number(s.dataset.star)];m.star=!m.star;render();}});
const modal=document.querySelector('#modal');
const attachmentInput=document.querySelector('#attachments');
const attachmentList=document.querySelector('#attachmentList');
let selectedAttachments=[];
function renderAttachments(){
 attachmentList.innerHTML=selectedAttachments.map((file,i)=>`<div class="attachment-chip"><span title="${file.name}">📎 ${file.name} · ${formatBytes(file.size)}</span><button type="button" data-remove-attachment="${i}" aria-label="Verwijder bijlage">×</button></div>`).join('');
}
function formatBytes(bytes){if(bytes<1024)return bytes+' B';if(bytes<1048576)return (bytes/1024).toFixed(1)+' KB';return (bytes/1048576).toFixed(1)+' MB';}
attachmentInput.addEventListener('change',()=>{
 for(const file of attachmentInput.files){if(!selectedAttachments.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified))selectedAttachments.push(file);}
 renderAttachments();attachmentInput.value='';
});
attachmentList.addEventListener('click',e=>{
 const button=e.target.closest('[data-remove-attachment]');
 if(button){selectedAttachments.splice(Number(button.dataset.removeAttachment),1);renderAttachments();}
});
document.querySelector('#composeBtn').onclick=()=>modal.hidden=false;
document.querySelector('#closeModal').onclick=()=>modal.hidden=true;
modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
document.querySelector('#composeForm').addEventListener('submit',e=>{
 e.preventDefault();
 alert('Dit is een ontwerpweergave. Bijlagen worden geselecteerd en getoond, maar e-mail verzenden wordt pas actief na de TransIP-mailverbinding.');
 modal.hidden=true;
});
render();if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));

// Settings workspace: preferences are stored locally in this browser.
(function(){
 const backdrop=document.querySelector('#settingsBackdrop');
 if(!backdrop)return;
 const storageKey='mazotyEmailSettingsV1';
 const ids=['settingName','settingContact','settingRole','signatureName','signatureText','signatureDefault','notifyNew','notifySound','notifyDesktop','notifyDigest','twoFactor','sessionNotice','themeChoice','languageChoice','timezoneChoice','compactView'];
 let extraUsers=[];
 let rules=[];
 function readSettings(){try{return JSON.parse(localStorage.getItem(storageKey)||'{}')}catch(e){return {}}}
 function openSettings(){loadSettings();backdrop.hidden=false}
 function closeSettings(){backdrop.hidden=true}
 document.querySelector('#openSettings').addEventListener('click',openSettings);
 document.querySelector('#profileSettings').addEventListener('click',openSettings);
 document.querySelector('#closeSettings').addEventListener('click',closeSettings);
 document.querySelector('#cancelSettings').addEventListener('click',closeSettings);
 backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeSettings()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!backdrop.hidden)closeSettings()});
 document.querySelectorAll('.settings-tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.settings-tab').forEach(x=>x.classList.toggle('active',x===tab));
  document.querySelectorAll('.settings-panel').forEach(p=>p.classList.toggle('active',p.dataset.settingsPanel===tab.dataset.panel));
 }));
 function loadSettings(){
  const data=readSettings();
  ids.forEach(id=>{const el=document.getElementById(id);if(!el)return;if(data[id]!==undefined){if(el.type==='checkbox')el.checked=!!data[id];else el.value=data[id];}});
  extraUsers=data.extraUsers||[];rules=data.rules||[];
  renderUsers();renderRules();applyAppearance();
 }
 function saveSettings(){
  const data=readSettings();
  ids.forEach(id=>{const el=document.getElementById(id);if(el)data[id]=el.type==='checkbox'?el.checked:el.value;});
  data.extraUsers=extraUsers;data.rules=rules;
  localStorage.setItem(storageKey,JSON.stringify(data));
  applyAppearance();
  const feedback=document.querySelector('#settingsFeedback');
  feedback.textContent='Opgeslagen op dit apparaat.';
  setTimeout(()=>feedback.textContent='Wijzigingen worden lokaal op dit apparaat bewaard.',2200);
 }
 function applyAppearance(){
  const theme=document.querySelector('#themeChoice').value;
  document.body.classList.toggle('dark-mode',theme==='dark');
  document.body.classList.toggle('compact-view',document.querySelector('#compactView').checked);
 }
 document.querySelector('#saveSettings').addEventListener('click',saveSettings);
 document.querySelector('#themeChoice').addEventListener('change',applyAppearance);
 document.querySelector('#compactView').addEventListener('change',applyAppearance);
 function renderUsers(){
  const list=document.querySelector('#userList');
  list.innerHTML='<div class="user-row"><div class="user-avatar">B</div><div class="user-details"><b>Bert Dekkers</b><span>sales@mazoty.nl</span></div><span class="role-pill">Eigenaar</span></div>';
  extraUsers.forEach((u,i)=>{
   const row=document.createElement('div');row.className='user-row';
   row.innerHTML='<div class="user-avatar"></div><div class="user-details"><b></b><span></span></div><span class="role-pill"></span><button class="remove-user" type="button" aria-label="Verwijder gebruiker">×</button>';
   row.querySelector('.user-avatar').textContent=(u.name||'G').slice(0,1).toUpperCase();
   row.querySelector('.user-details b').textContent=u.name;
   row.querySelector('.user-details span').textContent=u.email;
   row.querySelector('.role-pill').textContent=u.role;
   row.querySelector('.remove-user').addEventListener('click',()=>{extraUsers.splice(i,1);renderUsers()});
   list.appendChild(row);
  });
 }
 document.querySelector('#addUser').addEventListener('click',()=>{
  const name=prompt('Naam van de gebruiker:');if(!name||!name.trim())return;
  const email=prompt('E-mailadres van de gebruiker:');if(!email||!email.trim())return;
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert('Vul een geldig e-mailadres in.');return;}
  const role=prompt('Rol: eigenaar, gebruiker of beperkt','gebruiker');if(!role)return;
  extraUsers.push({name:name.trim(),email:email.trim(),role:role.trim()});renderUsers();
 });
 function renderRules(){
  const list=document.querySelector('#filterList');
  if(!rules.length){list.innerHTML='<div class="empty-rule">Nog geen eigen regels ingesteld.</div>';return;}
  list.innerHTML='';
  rules.forEach((r,i)=>{
   const row=document.createElement('div');row.className='rule-item';
   const label=document.createElement('span');label.textContent='Als onderwerp bevat: "'+r.term+'" → '+r.folder;
   const remove=document.createElement('button');remove.textContent='Verwijderen';remove.type='button';
   remove.addEventListener('click',()=>{rules.splice(i,1);renderRules()});
   row.append(label,remove);list.appendChild(row);
  });
 }
 document.querySelector('#addFilter').addEventListener('click',()=>{
  const term=prompt('Welk woord moet in het onderwerp staan?');if(!term||!term.trim())return;
  const folder=prompt('Naar welke map? Bijvoorbeeld Bestellingen, Leveranciers of Klanten.','Bestellingen');if(!folder||!folder.trim())return;
  rules.push({term:term.trim(),folder:folder.trim()});renderRules();
 });
 document.querySelector('#addMailbox').addEventListener('click',()=>alert('Mailbox toevoegen wordt beschikbaar zodra de beveiligde TransIP-mailserververbinding is ingericht. Vul je mailwachtwoord niet in deze demo in.'));
 loadSettings();
})();
