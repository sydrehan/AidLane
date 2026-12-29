'use strict';
(() => {
const E=window.AidLaneEngine, $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const STORAGE='aidlane-chat-studio-v1', memory={};
const blankState=()=>({workspaces:{hotel:E.freshDemo('hotel'),cafe:E.freshDemo('cafe')},leads:[],active:'hotel'});
function load(){
 try{const x=JSON.parse(localStorage.getItem(STORAGE)||'null');if(x&&x.workspaces&&typeof x.workspaces==='object'&&!Array.isArray(x.workspaces)&&Array.isArray(x.leads)){
  const workspaces={};Object.values(x.workspaces).slice(0,35).forEach(c=>{try{const cfg=E.cleanConfig(c);workspaces[cfg.id]=cfg}catch{}});
  if(!workspaces.hotel)workspaces.hotel=E.freshDemo('hotel');if(!workspaces.cafe)workspaces.cafe=E.freshDemo('cafe');
  return {workspaces,leads:x.leads.slice(0,200).filter(x=>x&&typeof x==='object'),active:workspaces[x.active]?x.active:'hotel'};}}
 catch{}
 return memory.state?E.clone(memory.state):blankState();
}
function save(state){memory.state=E.clone(state);try{localStorage.setItem(STORAGE,JSON.stringify(state));return true}catch{return false}}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function status(id,msg,error=false){const n=$(id);if(!n)return;n.textContent=msg;n.classList.toggle('error',error)}
function download(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function copy(text){try{await navigator.clipboard.writeText(text);return true}catch{return false}}
function storeLead(cfg,input){
 const snapshot=load(),record={id:'AQ-'+E.uniqueId().slice(0,8).toUpperCase(),workspaceId:cfg.id,createdAt:new Date().toISOString(),name:String(input.name||'').trim().slice(0,80),details:String(input.details||'').trim().slice(0,500),date:String(input.date||'').slice(0,25),contact:String(input.contact||'').trim().slice(0,80),status:'New'};
 snapshot.leads.unshift(record);snapshot.leads=snapshot.leads.slice(0,200);const persisted=save(snapshot);return {record,persisted};
}
function createChat(mount,cfg,onLead){
 mount.replaceChildren();
 const chat=el('div','chat');chat.style.setProperty('--accent',cfg.accent);
 const head=el('div','chat-head'),avatar=el('span','chat-avatar',cfg.name.trim().slice(0,1).toUpperCase()),identity=el('div','chat-identity'),title=el('b','',cfg.assistant),sub=el('small','','');
 sub.textContent=cfg.name+' · '+cfg.industry;identity.append(title,sub);head.append(avatar,identity,el('span','chat-status','TEST MODE'));
 const messages=el('div','messages');messages.setAttribute('role','log');messages.setAttribute('aria-live','polite');messages.setAttribute('aria-label','Conversation');
 const quick=el('div','quick-row');quick.setAttribute('aria-label','Suggested questions');
 const form=el('form','chat-form'),q=el('input');q.type='text';q.id='chatQuestion';q.maxLength=800;q.required=true;q.autocomplete='off';q.placeholder='Ask a business question…';q.setAttribute('aria-label','Your question');const send=el('button','chat-send','➤');send.type='submit';send.setAttribute('aria-label','Send question');form.append(q,send);
 const actions=el('div','chat-actions'),human=el('button','','Request human help');human.type='button';human.setAttribute('aria-expanded','false');actions.append(human,el('small','','Knowledge-based assistant'));
 const hand=el('form','handover');hand.hidden=true;
 hand.innerHTML='<h3>Prepare a test enquiry</h3><p>Use fictional details only. This request is saved locally, not transmitted or booked.</p><div class="form-grid"><label>Sample name<input name="name" maxlength="80" placeholder="e.g. Demo Guest" required></label><label>Preferred date (optional)<input name="date" type="date"></label></div><label>Sample contact (optional)<input name="contact" maxlength="80" placeholder="e.g. guest@example.test"></label><label>What do you need?<textarea name="details" rows="2" required maxlength="500" placeholder="e.g. Two guests, Saturday evening"></textarea></label><div class="settings-actions"><button class="btn primary small" type="submit">Save test enquiry</button><button type="button" class="btn outline small" id="cancelHandover">Cancel</button></div><p class="success-note" id="handoverStatus" role="status"></p>';
 chat.append(head,messages,quick,form,actions,hand);mount.append(chat);
 function bubble(text,kind,source){const b=el('div','bubble '+kind,text);if(source)b.append(el('span','bubble-source','Based on: '+source));messages.append(b);messages.scrollTop=messages.scrollHeight;return b}
 function showHandover(prefill=''){hand.hidden=false;human.setAttribute('aria-expanded','true');if(prefill&&!hand.elements.details.value)hand.elements.details.value=prefill;hand.querySelector('input[name=name]').focus()}
 function hideHandover(){hand.hidden=true;human.setAttribute('aria-expanded','false');human.focus()}
 function ask(value){
  const v=String(value||'').trim().slice(0,800);if(!v)return;
  bubble(v,'user');let result=E.respond(cfg,v);const b=bubble(result.text,'bot',result.source);
  if(result.kind==='handover'||result.kind==='unknown'){let btn=el('button','icon-btn','Prepare enquiry');btn.type='button';btn.style.marginTop='8px';btn.addEventListener('click',()=>showHandover(v));b.append(document.createElement('br'),btn)}
  q.value='';messages.scrollTop=messages.scrollHeight;
 }
 cfg.quick.forEach(x=>{const b=el('button','',x);b.type='button';b.addEventListener('click',()=>ask(x));quick.append(b)});if(!cfg.quick.length)quick.hidden=true;
 form.addEventListener('submit',e=>{e.preventDefault();ask(q.value);q.focus()});
 human.addEventListener('click',()=>hand.hidden?showHandover():hideHandover());
 hand.querySelector('#cancelHandover').addEventListener('click',hideHandover);
 hand.addEventListener('submit',e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(hand).entries());const {record,persisted}=storeLead(cfg,data);hand.reset();hand.querySelector('#handoverStatus').textContent='Test enquiry '+record.id+' saved '+(persisted?'in this browser.':'for this session.');bubble('Your test enquiry reference is '+record.id+'. '+(persisted?'It is saved locally in the workspace inbox.':'It is saved in this session.')+' Nothing was sent to a real business.','bot');if(onLead)onLead();
 });
 bubble(cfg.welcome,'bot');return {ask,reset:()=>{messages.replaceChildren();bubble(cfg.welcome,'bot');hand.reset();hand.hidden=true;hand.querySelector('#handoverStatus').textContent='';human.setAttribute('aria-expanded','false');q.value='';q.focus()}};
}
if(document.body.dataset.page==='assistant'){
 const id=new URLSearchParams(location.search).get('business')==='cafe'?'cafe':'hotel',c=E.freshDemo(id);
 $('#hotelDemo').classList.toggle('active',id==='hotel');$('#cafeDemo').classList.toggle('active',id==='cafe');document.title=c.assistant+' | AidLane demo';createChat($('#chatMount'),c,()=>{});return;
}
let state=load(),active=state.active,tab='knowledge',editing=-1,chatControl=null;
const cfg=()=>state.workspaces[active];
function persist(){state.active=active;return save(state)}
function syncLeads(){state.leads=load().leads;}
function refreshWorkspaceList(){
 const list=$('#workspaceList');list.replaceChildren();
 for(const c of Object.values(state.workspaces)){
  const b=el('button','workspace');b.type='button';b.setAttribute('aria-pressed',String(c.id===active));b.append(el('strong','',c.name),el('small','',(c.sample?'Fictional demo · ':'Local configuration · ')+c.industry));b.addEventListener('click',()=>{active=c.id;persist();render();});list.append(b);
 }
}
function renderSettings(){
 const c=cfg();$('#businessName').value=c.name;$('#assistantName').value=c.assistant;$('#businessType').value=c.industry;if(!$('#businessType').value)$('#businessType').value='Other business';$('#accent').value=c.accent;$('#welcome').value=c.welcome;$('#quickQuestions').value=c.quick.join('\n');$('#workspaceTitle').textContent=c.name;$('#workspaceMeta').textContent=c.sample?'Fictional demo · Local edits only':'Custom local workspace · Not publicly shared';$('#faqCount').textContent=String(c.faqs.length);status('#settingsStatus','');$('#faqSearch').value='';closeFaq();renderFaqs();
}
function renderFaqs(){
 const c=cfg(),list=$('#faqList'),term=$('#faqSearch').value.toLowerCase().trim();list.replaceChildren();$('#faqCount').textContent=c.faqs.length;
 c.faqs.forEach((f,i)=>{if(term&&!((f.question+' '+f.answer+' '+f.keywords).toLowerCase().includes(term)))return;const row=el('article','faq-row'),copyBox=el('div');copyBox.append(el('b','',f.question),el('p','',f.answer));if(f.keywords)copyBox.append(el('p','terms','Matching terms: '+f.keywords));const controls=el('div','row-actions'),edit=el('button','icon-btn','Edit'),remove=el('button','icon-btn delete','Remove');edit.type=remove.type='button';edit.setAttribute('aria-label','Edit FAQ: '+f.question);remove.setAttribute('aria-label','Remove FAQ: '+f.question);edit.addEventListener('click',()=>openFaq(i));remove.addEventListener('click',()=>{if(confirm('Remove this approved FAQ?')){c.faqs.splice(i,1);persist();renderFaqs();renderChat()}});controls.append(edit,remove);row.append(copyBox,controls);list.append(row)});
 if(!list.children.length)list.append(el('p','empty',term?'No matching questions.':'No approved FAQs yet. Add one to teach the assistant.'));
}
function closeFaq(){editing=-1;$('#faqForm').hidden=true;$('#faqForm').reset()}
function openFaq(i=-1){if(i<0&&cfg().faqs.length>=80){status('#settingsStatus','Maximum 80 FAQs in this prototype.',true);return}editing=i;$('#faqForm').hidden=false;$('#faqFormTitle').textContent=i===-1?'Add approved knowledge':'Edit approved knowledge';const f=cfg().faqs[i]||{};$('#faqQuestion').value=f.question||'';$('#faqAnswer').value=f.answer||'';$('#faqKeywords').value=f.keywords||'';$('#faqQuestion').focus()}
function renderChat(){chatControl=createChat($('#chatMount'),cfg(),()=>{syncLeads();renderInbox()})}
function renderInbox(){
 const entries=state.leads.filter(x=>x.workspaceId===active);$('#leadCount').textContent=entries.length;$('#inboxTotal').textContent=entries.length;$('#inboxPending').textContent=entries.filter(x=>x.status==='New').length;const list=$('#inboxList');list.replaceChildren();
 entries.forEach(x=>{const box=el('article','lead-row');box.append(el('strong','',String(x.name||'Sample guest')+' · '+String(x.status||'New')),el('small','',String(x.id||'')+' · '+new Date(x.createdAt||Date.now()).toLocaleString()),el('p','',String(x.details||'')));if(x.date)box.append(el('p','','Preferred date: '+x.date));if(x.contact)box.append(el('p','','Sample contact: '+x.contact));if(x.status==='New'){const b=el('button','btn outline small','Mark reviewed');b.type='button';b.addEventListener('click',()=>{syncLeads();let r=state.leads.find(y=>y.id===x.id&&y.workspaceId===active);if(r){r.status='Reviewed';persist();renderInbox()}});box.append(b)}list.append(box)});
 if(!entries.length)list.append(el('p','empty','No enquiries yet. Try Request human help in the customer view.'));
 $('#exportEnquiries').disabled=!entries.length;
}
function setTab(k){tab=k;all('.tab').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===k)));['knowledge','inbox','share'].forEach(t=>$('#'+t+'Pane').hidden=t!==k);if(k==='inbox'){syncLeads();renderInbox()}if(k==='share')renderShare()}
function renderShare(){const origin=location.origin,id=cfg().id==='cafe'?'cafe':'hotel';$('#embedCode').value='<iframe src="'+origin+'/assistant?business='+id+'" title="AidLane business assistant demo" width="100%" height="650" loading="lazy" style="border:0;border-radius:16px"></iframe>';status('#shareStatus','')}
function render(){refreshWorkspaceList();renderSettings();renderInbox();renderShare();setTab(tab);renderChat()}
$('#settingsForm').addEventListener('submit',e=>{
 e.preventDefault();const c=cfg();try{state.workspaces[active]=E.cleanConfig({...c,name:$('#businessName').value,assistant:$('#assistantName').value,industry:$('#businessType').value,accent:$('#accent').value,welcome:$('#welcome').value,quick:$('#quickQuestions').value.split('\n')});const ok=persist();refreshWorkspaceList();renderSettings();renderChat();status('#settingsStatus',ok?'Saved on this device.':'Saved for this session; browser storage unavailable.')}catch(err){status('#settingsStatus',String(err.message||err),true)}
});
$('#newFaq').addEventListener('click',()=>openFaq());$('#cancelFaq').addEventListener('click',closeFaq);$('#faqSearch').addEventListener('input',renderFaqs);
$('#faqForm').addEventListener('submit',e=>{e.preventDefault();const f={question:$('#faqQuestion').value.trim(),answer:$('#faqAnswer').value.trim(),keywords:$('#faqKeywords').value.trim()};if(!f.question||!f.answer)return;const c=cfg();if(editing<0)c.faqs.push(f);else c.faqs[editing]=f;persist();closeFaq();renderFaqs();renderChat();status('#settingsStatus','Knowledge updated. Ask a new question to test it.');});
all('.tab').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.tab)));
$('#resetConversation').addEventListener('click',()=>chatControl.reset());
$('#createWorkspace').addEventListener('click',()=>{if(Object.keys(state.workspaces).length>=35){status('#settingsStatus','Maximum 35 local workspaces.',true);return}$('#newWorkspaceForm').reset();$('#newWorkspaceDialog').showModal();$('#newBusinessName').focus()});
$('#closeNewWorkspace').addEventListener('click',()=>$('#newWorkspaceDialog').close());
$('#newWorkspaceForm').addEventListener('submit',e=>{e.preventDefault();const c=E.newConfig($('#newBusinessName').value,$('#newBusinessType').value);state.workspaces[c.id]=c;active=c.id;tab='knowledge';persist();$('#newWorkspaceDialog').close();render();});
$('#duplicateWorkspace').addEventListener('click',()=>{if(Object.keys(state.workspaces).length>=35){status('#settingsStatus','Maximum 35 local workspaces.',true);return}const c=E.clone(cfg());c.id=E.uniqueId();c.name+=' (copy)';c.assistant=c.name+' Assistant';c.sample=false;state.workspaces[c.id]=c;active=c.id;tab='knowledge';persist();render()});
$('#exportConfig').addEventListener('click',()=>download('aidlane-'+cfg().name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.json',JSON.stringify({format:'aidlane-chat-config-v1',config:cfg()},null,2),'application/json'));
$('#importConfig').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>300000)throw Error('File exceeds 300 KB.');if(Object.keys(state.workspaces).length>=35)throw Error('Maximum 35 local workspaces.');const imported=JSON.parse(await f.text());const c=E.cleanConfig(imported.config||imported);c.id=E.uniqueId();c.sample=false;state.workspaces[c.id]=c;active=c.id;tab='knowledge';persist();render()}catch(err){status('#shareStatus','Could not import: '+err.message,true)}finally{e.target.value=''}});
all('[data-copy-link]').forEach(b=>b.addEventListener('click',async()=>{const ok=await copy(location.origin+'/assistant?business='+b.dataset.copyLink);status('#shareStatus',ok?'Demo link copied.':'Copy the demo link from the link above.',!ok)}));
$('#copyEmbed').addEventListener('click',async()=>{const code=$('#embedCode');const ok=await copy(code.value);if(!ok){code.focus();code.select()}status('#shareStatus',ok?'Embed code copied.':'Select and copy the embed code.',!ok)});
$('#exportEnquiries').addEventListener('click',()=>{syncLeads();const rows=state.leads.filter(x=>x.workspaceId===active);const field=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};const csv=[['Reference','Created','Sample name','Sample contact','Preferred date','Details','Status'],...rows.map(x=>[x.id,x.createdAt,x.name,x.contact,x.date,x.details,x.status])].map(r=>r.map(field).join(',')).join('\r\n');download('aidlane-test-enquiries.csv',csv,'text/csv;charset=utf-8')});
persist();render();
})();
