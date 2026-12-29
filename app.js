const demos={
 hotel:{tag:"HOSPITALITY",title:"Manage a room enquiry",desc:"A guest asks about a weekend stay. Collect booking details, check approved availability, and send the request to staff for confirmation.",steps:["Guest enquiry","Availability check","Staff confirmation"],output:[["Requested dates","12–14 February"],["Guests","2 adults"],["Room preference","Double room"],["Status","Pending staff confirmation"]],note:"A booking is never confirmed without verified availability."},
 cafe:{tag:"FOOD & BEVERAGE",title:"From table order to bill",desc:"A café customer selects dishes from a digital menu. The order appears in the kitchen queue, and the bill is calculated from approved menu prices.",steps:["Table order","Kitchen ticket","Review bill"],output:[["Table","06"],["Order","2 coffees, 1 sandwich"],["Subtotal","₹450 (sample)"],["Status","Awaiting staff review"]],note:"All prices are fictional sample values; final billing follows the business's configured rules."},
 retail:{tag:"RETAIL",title:"Track inventory after a sale",desc:"A shop records a sale, updates item counts and flags inventory that needs to be checked.",steps:["Record sale","Update stock","Review alert"],output:[["Product","Notebook"],["Quantity sold","3"],["Remaining stock","7"],["Status","Low stock — review"]],note:"Stock changes depend on confirmed sales and configured thresholds."},
 ai:{tag:"AI ASSISTANCE",title:"Answer a business enquiry",desc:"A customer asks a question. The assistant consults approved business information and prepares an answer or transfers it to staff when uncertain.",steps:["Customer question","Business knowledge","Answer / handover"],output:[["Question","Do you have a weekend package?"],["Source","Example policy / catalogue"],["Draft","Please share your dates and guest count."],["Status","Ready for review"]],note:"This is an illustrative response, not a live AI call."},
 billing:{tag:"FINANCE OPERATIONS",title:"Prepare a quotation draft",desc:"Select catalogue items and quantities. The system calculates a draft from configured prices and presents it for human approval.",steps:["Select items","Calculate totals","Review draft"],output:[["Quote","Q-EXAMPLE-01"],["Quantity","2 × sample service"],["Subtotal","₹2,000 (illustrative)"],["Status","Draft, not issued"]],note:"Rates and applicable taxes require business configuration and validation."},
 appt:{tag:"LOCAL SERVICES",title:"Handle an appointment request",desc:"Collect the customer's preferred slot, check an authorized calendar, then request confirmation from the business.",steps:["Request","Check schedule","Confirm with staff"],output:[["Requested service","Consultation"],["Preferred slot","Thursday, 3 PM"],["Customer","Sample customer"],["Status","Pending confirmation"]],note:"No actual appointment or reminder is created by this demo."}
}
let current="hotel";
function chooseTab(key){current=key;const d=demos[key];document.querySelectorAll("[data-tab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===key)));document.getElementById("demoPanel").setAttribute("aria-labelledby","tab-"+key);document.querySelectorAll("[data-tab]").forEach(b=>b.tabIndex=b.dataset.tab===key?0:-1);document.getElementById("demoTag").textContent=d.tag;document.getElementById("demoTitle").textContent=d.title;document.getElementById("demoDesc").textContent=d.desc;const flow=document.getElementById("flow");flow.replaceChildren(...d.steps.map(s=>{const e=document.createElement("span");e.textContent=s;return e}));const p=document.createElement("p");p.className="faint";p.textContent="Run the example to see a sample output.";document.getElementById("resultBody").replaceChildren(p)}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>chooseTab(b.dataset.tab)));
document.getElementById("runDemo").addEventListener("click",()=>{const d=demos[current];const list=document.createElement("ul");list.className="result-list";d.output.forEach(([k,v])=>{const li=document.createElement("li"),a=document.createElement("span"),b=document.createElement("span");a.textContent=k;b.textContent=v;li.append(a,b);list.append(li)});const note=document.createElement("p");note.className="faint";note.textContent=d.note;document.getElementById("resultBody").replaceChildren(list,note)});
const mapping={"Hotel management":"hotel","Restaurants & cafés":"cafe","Retail management":"retail","Appointment management":"appt","AI business agents":"ai","Billing automation":"billing"};
document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>{chooseTab(mapping[b.dataset.product]);const opt=[...document.querySelectorAll("#planForm input[type=checkbox]")].find(c=>c.value===b.dataset.product);if(opt)opt.checked=true;document.getElementById("preview").scrollIntoView({behavior:"smooth"});document.querySelector('[data-tab="'+mapping[b.dataset.product]+'"]').focus({preventScroll:true})}));
document.getElementById("planForm").addEventListener("submit",e=>{e.preventDefault();const business=document.getElementById("business").value, selected=[...document.querySelectorAll("#planForm input:checked")].map(i=>i.value), problem=document.getElementById("problem").value.trim();document.getElementById("summaryText").textContent="Business: "+business+"\nSolutions: "+(selected.join(", ")||"Not selected")+"\nCurrent challenge: "+(problem||"Not specified")+"\nNext step: discuss scope, compatibility and pricing.";document.getElementById("emailSummary").href="mailto:theinfinitediaries@gmail.com?subject="+encodeURIComponent("AidLane business enquiry")+"&body="+encodeURIComponent(document.getElementById("summaryText").textContent);document.getElementById("summary").hidden=false});
document.getElementById("copySummary").addEventListener("click",async()=>{const button=document.getElementById("copySummary");try{await navigator.clipboard.writeText(document.getElementById("summaryText").textContent);button.textContent="Copied";setTimeout(()=>button.textContent="Copy summary",2000)}catch{button.textContent="Select and copy the summary above"}});
const chatExamples={
 restaurant:{question:"Can I book a table?",answer:"I can collect your booking request. Please tell me your preferred date, time and number of guests. A staff member would confirm availability."},
 hotel:{question:"What rooms are available?",answer:"I would check the hotel's approved availability for your dates. Share when you plan to arrive and how many guests are travelling; the reception team can confirm the booking."},
 shop:{question:"Do you have this item in stock?",answer:"Tell me the product name or item code. With an approved inventory connection I could look up stock, or route the question to your shop team."},
 team:{question:"Help me draft a reply.",answer:"I can prepare a draft based on your approved FAQ and business policies. You can review and edit it before any reply is sent."}
};
document.querySelectorAll("[data-chat]").forEach(button=>{button.setAttribute("aria-pressed","false");button.addEventListener("click",()=>{
 const example=chatExamples[button.dataset.chat];const box=document.getElementById("chatContent");
 const make=(text,kind)=>{const el=document.createElement("div");el.className="chat-message "+kind;el.textContent=text;return el};
 box.replaceChildren(make("Choose a sample question to explore an assistant tailored to your business.","bot"),make(example.question,"user"),make(example.answer,"bot"));
 document.querySelectorAll("[data-chat]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
})});
const menuButton=document.getElementById("menuButton"),navigation=document.getElementById("navigation");
function closeMenu(){navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation")}
menuButton.addEventListener("click",()=>{if(navigation.classList.contains("open")){closeMenu();return}navigation.classList.add("open");menuButton.setAttribute("aria-expanded","true");menuButton.setAttribute("aria-label","Close navigation")});
navigation.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&navigation.classList.contains("open")){closeMenu();menuButton.focus()}});
document.querySelector("[data-ai-plan]").addEventListener("click",()=>{document.querySelector('#planForm input[value="AI business agents"]').checked=true});
const tabButtons=[...document.querySelectorAll("[data-tab]")];
tabButtons.forEach((b,i)=>b.addEventListener("keydown",e=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const next=e.key==="Home"?0:e.key==="End"?tabButtons.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabButtons.length)%tabButtons.length;chooseTab(tabButtons[next].dataset.tab);tabButtons[next].focus()}));
chooseTab("hotel");

/* Portfolio filters and case study viewer. */
const workCards=[...document.querySelectorAll('.work-card')],workFilters=[...document.querySelectorAll('[data-work-filter]')];
workFilters.forEach(filter=>filter.addEventListener('click',()=>{
 const kind=filter.dataset.workFilter;
 workFilters.forEach(f=>f.setAttribute('aria-pressed',String(f===filter)));
 workCards.forEach(c=>c.hidden=kind!=='all'&&c.dataset.kind!==kind);
 const count=workCards.filter(c=>!c.hidden).length;
 document.getElementById('workCount').textContent=count+' project'+(count===1?'':'s');
}));
const workDialog=document.getElementById('workDialog'),workDialogBody=document.getElementById('workDialogBody');
let workTrigger;
document.querySelectorAll('[data-open-work]').forEach(button=>button.addEventListener('click',()=>{
 const card=workCards.find(c=>c.dataset.project===button.dataset.openWork);if(!card)return;
 const visual=card.querySelector('.work-art'),v=document.createElement('div');v.className='work-dialog-visual';v.style.cssText=visual.style.cssText;
 Array.from(visual.children).filter(n=>!n.classList.contains('work-view')).forEach(n=>v.append(n.cloneNode(true)));
 const copy=document.createElement('div');copy.className='work-dialog-copy';
 const label=card.querySelector('.work-label').cloneNode(true),title=document.createElement('h3');title.id='workDialogTitle';title.textContent=card.querySelector('h3').textContent;
 const lead=card.querySelector('.work-headline').cloneNode(true);copy.append(label,title,lead,card.querySelector('.work-detail').content.cloneNode(true),card.querySelector('.work-status').cloneNode(true));
 workDialogBody.replaceChildren(v,copy);workTrigger=button;workDialog.showModal();workDialog.scrollTop=0;workDialog.querySelector('.work-close').focus();
}));
workDialog.querySelector('.work-close').addEventListener('click',()=>workDialog.close());
workDialog.addEventListener('click',e=>{if(e.target===workDialog){const r=workDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)workDialog.close()}});
workDialog.addEventListener('close',()=>{if(workTrigger)workTrigger.focus()});

const waWidget=document.getElementById('whatsappWidget'),waSummary=waWidget.querySelector('summary');
document.getElementById('waClose').addEventListener('click',()=>{waWidget.open=false;waSummary.focus()});
document.addEventListener('click',e=>{if(waWidget.open&&!waWidget.contains(e.target))waWidget.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&waWidget.open){waWidget.open=false;waSummary.focus()}});
