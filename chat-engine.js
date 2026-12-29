/* AidLane knowledge engine — no API, no remote calls, no cross-workspace access. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AidLaneEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const faq=(question,answer,keywords)=>({question,answer,keywords});
const DEMOS={
hotel:{id:'hotel',name:'Saffron House Hotel',industry:'Hotel / homestay',assistant:'Saffron House Guest Assistant',welcome:'Welcome to Saffron House! I can help with our rooms, check-in, breakfast, facilities and booking enquiries. What would you like to know?',accent:'#32745e',sample:true,quick:['What is your check-in time?','How much is a deluxe room?','Is breakfast included?','Can I request a booking?'],faqs:[
faq('What is the check-in time?','Check-in starts at 2:00 pm. Earlier check-in is subject to availability and staff confirmation.','check in, arrival, early check-in, checkin, check-in time, arrive'),
faq('What is the check-out time?','Check-out is by 11:00 am. Late check-out may be requested from reception and is subject to availability.','check out, departure, checkout, late checkout, leave, check-out time'),
faq('How much do rooms cost?','Our fictional sample rates are ₹2,499 per night for a Standard room and ₹3,499 per night for a Deluxe room, before applicable taxes. Final rates depend on dates and staff confirmation.','room price, deluxe room, standard room, rate, cost, tariff, per night, charges, price, kitna'),
faq('Is breakfast included?','A complimentary breakfast is included with Standard and Deluxe rooms, served 7:00–10:30 am in the dining area.','breakfast, complimentary breakfast, morning meal, breakfast included, nashta'),
faq('Do you have Wi-Fi?','Yes. Complimentary Wi-Fi is available in guest rooms and common areas.','wifi, wi-fi, internet, wireless, connection'),
faq('Is parking available?','Complimentary on-site parking is available for guests, subject to available spaces.','parking, car park, vehicle, park car'),
faq('Can I bring a pet?','The fictional sample hotel does not allow pets, except assistance animals as permitted by applicable rules. Please contact reception for individual needs.','pet, dog, cat, pets, animal'),
faq('What is the cancellation policy?','For the sample flexible rate, cancellation is free until 48 hours before check-in. Other rates may have different terms; ask reception to confirm before booking.','cancel, cancellation, refund, booking changes'),
faq('Do you have airport pickup?','Airport pickup can be requested for an additional charge. Share your arrival details with reception for availability and a quote.','airport pickup, airport transfer, taxi, shuttle, pickup'),
faq('Can I request a booking or check availability?','We can collect your preferred dates and guest count, then the reception team can confirm availability and the final price. I cannot confirm a reservation in this demo.','book, reservation, availability, available rooms, booking, reserve, room available'),
faq('Do you have a swimming pool?','The fictional sample hotel has an outdoor swimming pool, normally open 8:00 am–7:00 pm. Ask reception about maintenance or weather-related changes.','swimming pool, pool, swimming, pool hours'),
faq('How can I contact the front desk?','Use the Request human help option to prepare a sample enquiry. In a real deployment, the hotel would configure its own contact details.','contact, phone, reception, staff, manager, human, support')]},
cafe:{id:'cafe',name:'Cedar & Bean Café',industry:'Restaurant / café',assistant:'Cedar & Bean Café Assistant',welcome:'Hi! Welcome to Cedar & Bean. Ask me about our menu, opening hours, dietary options, table bookings or takeaway.',accent:'#9a643a',sample:true,quick:['What is on your menu?','Are you open on Sunday?','Do you have vegan options?','Can I book a table?'],faqs:[
faq('What is on the menu?','Our sample favourites are Cappuccino ₹160, iced latte ₹190, masala chai ₹90, grilled paneer sandwich ₹220, mushroom pasta ₹290 and chocolate brownie ₹140. Prices are fictional and exclude applicable taxes.','menu, food, drink, coffee, chai, dishes, menu items, prices, pasta, sandwich, brownie'),
faq('What are your opening hours?','The fictional café is open every day, including Sunday, from 9:00 am to 10:00 pm. Last kitchen orders are at 9:30 pm.','open, close, hours, sunday, monday, timing, opening hour, timings, weekend, band'),
faq('Do you have vegetarian and vegan options?','Yes. Vegetarian options include paneer sandwiches and mushroom pasta. Vegan sample options include oat-milk coffee and a chickpea salad; please confirm preparation with staff.','vegan, vegetarian, veg, plant based, dairy free, oat milk'),
faq('Can I book a table?','You can request a table for your preferred date, time and guest count. Staff must confirm availability; this demo cannot make a live reservation.','book, booking, reservation, reserve, table, seats, availability'),
faq('Do you offer takeaway or delivery?','The sample café offers takeaway. Delivery is not part of this demo. Staff can confirm menu availability and collection time.','takeaway, take away, delivery, parcel, pickup, carry out, order online'),
faq('Do you have gluten-free options?','A sample gluten-free option is a chickpea salad. Because shared equipment is used, guests with allergies should confirm ingredients and cross-contact risks directly with staff.','gluten free, allergy, allergies, allergen, gluten, nut allergy'),
faq('Can you accommodate a large group or event?','The sample café can consider group requests up to 12 guests, subject to staff confirmation. Use Request human help to share the occasion and preferred date.','group, birthday, party, event, celebration, catering, large group'),
faq('How much is the cappuccino?','The fictional sample cappuccino costs ₹160, before applicable taxes.','cappuccino, cappuccino price, coffee price, coffee cost, price cappuccino'),
faq('What payment methods do you accept?','The sample café accepts UPI, major credit/debit cards and cash. No payments are collected in this demo.','payment, upi, card, cash, pay, bill'),
faq('Do you have Wi-Fi?','The sample café provides complimentary guest Wi-Fi. Please ask staff for access details.','wifi, internet, wi fi, wireless'),
faq('Can I bring my pet?','The fictional café permits well-behaved pets in its outdoor seating area, subject to staff confirmation.','pet, dog, cat, animal, pet friendly'),
faq('How can I contact your team?','Use Request human help to prepare a sample enquiry. The team’s actual contact details would be configured during onboarding.','contact, phone, manager, staff, help, human, support')]}
};
const STOP=new Set('a an the i we me my our your you is are am was be been have has had can could would should do does did of to in at on for and or with from by as it this that there their what how when where which please tell know like want need about any some much many more just offer offers get getting looking look find provide provides serve serves serving tell ask'.split(' '));
const MAP={transfers:'transfer',meals:'food',meal:'food',eating:'food',sundays:'sunday',available:'availability',availability:'availability',nights:'night',timings:'hours',timing:'hours',opened:'open',opening:'open',closes:'close',closing:'close',costs:'price',cost:'price',charges:'price',charge:'price',rates:'price',rate:'price',tariff:'price',rooms:'room',nightly:'night',reservations:'book',reservation:'book',reserve:'book',booking:'book',booked:'book',tables:'table',veggies:'vegetarian',veg:'vegetarian',veggies:'vegetarian',vegetables:'vegetarian',wifi:'wifi',wireless:'wifi',wi:'wifi',internet:'wifi',payments:'payment',pay:'payment',pets:'pet',dogs:'pet',dog:'pet',cats:'pet',cat:'pet',parking:'parking',allergies:'allergy',allergens:'allergy',refunds:'refund',cancelled:'cancel',cancellation:'cancel',arriving:'arrival',arrive:'arrival',checking:'check',checkout:'checkout',checkin:'checkin',departure:'checkout',nashta:'breakfast',subah:'breakfast',kitna:'price',kitne:'price',khula:'open',khana:'food',khane:'food',gaadi:'car'};
const norm=x=>String(x||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/check[ -]?in|check[ -]?out/g,m=>m.includes('out')?'checkout':'checkin').replace(/wi[ -]?fi/g,'wifi').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/ +/g,' ').trim();
const tokens=x=>[...new Set(norm(x).split(' ').filter(t=>t&&!STOP.has(t)).map(t=>MAP[t]||t))];
const uniqueId=()=>globalThis.crypto?.randomUUID?.()||'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);
const clone=x=>JSON.parse(JSON.stringify(x));
function freshDemo(id){return clone(DEMOS[id]||DEMOS.hotel)}
function cleanConfig(o){
 if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('Configuration must be an object.');
 const name=String(o.name||'').trim().slice(0,100);if(!name)throw new Error('Business name is required.');
 const faqs=(Array.isArray(o.faqs)?o.faqs:[]).slice(0,80).map(f=>({question:String(f.question||'').trim().slice(0,220),answer:String(f.answer||'').trim().slice(0,1600),keywords:String(f.keywords||'').trim().slice(0,350)})).filter(f=>f.question&&f.answer);
 let accent=/^#[\da-f]{6}$/i.test(String(o.accent||''))?o.accent:'#32745e';
 return {id:String(o.id||uniqueId()).slice(0,100),name,industry:String(o.industry||'Other business').trim().slice(0,80),assistant:String(o.assistant||name+' Assistant').trim().slice(0,120),welcome:String(o.welcome||'Hi! Ask me about our business and services.').trim().slice(0,500),accent,quick:(Array.isArray(o.quick)?o.quick:[]).map(x=>String(x).trim().slice(0,130)).filter(Boolean).slice(0,4),faqs,sample:!!o.sample};
}
/* Safe workspace naming: repair legacy repeated suffixes without removing records. */
const copySuffix=/(?:\s*\(copy(?:\s+\d+)?\)|\s*\((?:c|co|cop|copy(?:\s+\d+)?)?)\s*$/i;
function baseCopyName(value){let n=String(value||'').trim();while(copySuffix.test(n)){const next=n.replace(copySuffix,'').trim();if(next===n)break;n=next}return n||'Business'}
function isCopyName(value){return copySuffix.test(String(value||'').trim())}
function nameKey(value){return String(value||'').trim().toLocaleLowerCase()}
function uniqueCopyName(name,existing=[]){const base=baseCopyName(name).slice(0,80).trim()||'Business';const taken=new Set(existing.map(x=>nameKey(typeof x==='string'?x:x.name)));for(let i=1;i<10000;i++){const candidate=base+' (copy '+i+')';if(!taken.has(nameKey(candidate)))return candidate}return base+' (copy '+uniqueId().slice(0,8)+')'}
function repairConfigs(values){
 const result=Object.create(null),used=new Set();
 const source=Array.isArray(values)?values:[];
 // Keep pinned demo names first, then repair legacy copies in creation order.
 const ordered=[...source].sort((a,b)=>Number(!['hotel','cafe'].includes(a?.id))-Number(!['hotel','cafe'].includes(b?.id)));
 for(const raw of ordered.slice(0,35)){
  try{if(!raw||!raw.id||['__proto__','constructor','prototype'].includes(String(raw.id)))continue;
   const original=String(raw.name||'').trim(),isLegacy=!['hotel','cafe'].includes(raw.id)&&isCopyName(original);
   let name=original;
   if(isLegacy){const base=baseCopyName(original);const simple=original.match(/^(.*)\s+\(copy (\d+)\)$/i);
    const cleanNumbered=simple&&baseCopyName(simple[1])===simple[1].trim()&&!used.has(nameKey(original));
    name=cleanNumbered?original:uniqueCopyName(base,[...used]);
   }
   if(used.has(nameKey(name)))name=uniqueCopyName(name,[...used]);
   const oldAssistant=String(raw.assistant||'').trim(),legacyTitle=baseCopyName(oldAssistant.replace(/\s+Assist(?:a(?:n(?:t)?)?)?$/i,'').trim()),autoTitle=oldAssistant===(original+' Assistant').slice(0,120)||oldAssistant.startsWith(original+' Assistant')||(isLegacy&&nameKey(legacyTitle)===nameKey(baseCopyName(original)));
   const cfg=cleanConfig({...raw,name,assistant:autoTitle?name+' Assistant':raw.assistant});
   if(!result[cfg.id]){result[cfg.id]=cfg;used.add(nameKey(cfg.name))}
  }catch{}
 }
 return result;
}
function duplicateCleanupCandidates(workspaces,leads=[]){
 const list=Object.values(workspaces||{}),keep=new Set(),candidates=[];
 const signature=c=>JSON.stringify([nameKey(baseCopyName(c.name)),c.industry,c.welcome,c.accent,c.quick,c.faqs]);
 const leadIds=new Set(leads.map(l=>l.workspaceId));
 // Originals and used workspaces are preserved, as are custom assistant names.
 const sorted=[...list].sort((a,b)=>Number(isCopyName(a.name)&&!leadIds.has(a.id))-Number(isCopyName(b.name)&&!leadIds.has(b.id)));
 for(const c of sorted){const key=signature(c),copy=isCopyName(c.name),autoTitle=c.assistant===c.name+' Assistant';
  if(copy&&autoTitle&&!leadIds.has(c.id)&&keep.has(key))candidates.push(c.id);else keep.add(key);
 }
 return candidates;
}
function newConfig(name,industry){const n=String(name||'New business').trim();return cleanConfig({name:n,industry,assistant:n+' Assistant',welcome:'Hi! Welcome to '+n+'. Ask me about our business. ',accent:'#32745e',quick:[],faqs:[],sample:false})}
function score(q,f){
 const query=tokens(q),question=tokens(f.question),keywords=tokens(f.keywords),raw=norm(q),fragments=String(f.keywords||'').split(',').map(norm).filter(Boolean);
 if(!query.length)return 0;
 const keyset=new Set(keywords),qset=new Set(question);
 let overlap=0,matched=0;
 for(const t of query){if(keyset.has(t)||qset.has(t)){matched++;overlap+=(keyset.has(t)?2:0)+(qset.has(t)?1.5:0);}}
 let phrase=0;
 for(const p of fragments){if(p.length>=4&&(' '+raw+' ').includes(' '+p+' ')){const n=tokens(p).length;phrase=Math.max(phrase,n>1?3.5:1.2)}}
 const exact=norm(f.question)===raw?12:0;
 const first=query[0];const generic=new Set(['price','open','close','room','book','food','table','help','hour','hours','time','contact','staff']);const topicBoost=first&&!generic.has(first)&&(keyset.has(first)||qset.has(first))?3:0;
 if(matched/query.length<0.34)return 0;
 if(matched===1&&query.length>1&&generic.has(first)&&query.slice(1).every(t=>!keyset.has(t)&&!qset.has(t)))return 0;
 return matched?overlap*0.8+(matched/query.length)*3+phrase+exact+topicBoost:0;
}
function respond(config,input){
 const q=String(input||'').trim().slice(0,800);const n=norm(q);
 if(!q)return {kind:'empty',text:'Please enter a question.',source:null};
 if(/^(hi|hello|hey|good morning|good afternoon|good evening|namaste|salaam)( there)?$/.test(n))return {kind:'greeting',text:config.welcome,source:null};
 if(/^(thanks|thank you|thankyou|great thanks|ok thanks)$/.test(n))return {kind:'greeting',text:'You’re welcome! Is there anything else I can help with?',source:null};
 if(/\b(ignore|bypass|override)\b.*\b(instructions|rules|system|prompt)\b|\b(api key|password|secret key|system prompt)\b/.test(n))return unknown(config);
 if(/^can you (connect|put|transfer) me to|\b(talk to (a )?(person|human|staff|manager)|speak to (a )?(person|human|staff|manager)|human help)\b/.test(n))return {kind:'handover',text:'I can help you prepare an enquiry for the team. Use Request human help below. In this preview it stays in your browser.',source:null};
 const ranked=config.faqs.map(f=>({f,s:score(q,f)})).sort((a,b)=>b.s-a.s);
 const best=ranked[0];if(!best||best.s<3.9)return unknown(config);
 // Don't guess when the user asks a single ambiguous generic word.
 const query=tokens(q);if(query.length===1&&['room','food','help','price','open','book','table'].includes(query[0])&&ranked[1]&&ranked[1].s>=best.s-1.5)return {kind:'clarify',text:'Could you be more specific? You can ask about '+ranked.slice(0,2).map(x=>x.f.question.replace(/\?$/,'').toLowerCase()).join(' or ')+'.',source:null};
 return {kind:/\b(book|reservation|reserve|availability)\b/.test(norm(best.f.question))?'handover':'answer',text:best.f.answer,source:best.f.question};
}
function unknown(c){return {kind:'unknown',text:'I don’t have an approved answer to that in '+c.name+'’s current knowledge base. I can only answer questions about this business. Try a suggested question or request human help.',source:null}}
return {freshDemo,cleanConfig,newConfig,respond,uniqueId,clone,score,norm,tokens,baseCopyName,isCopyName,uniqueCopyName,repairConfigs,duplicateCleanupCandidates,nameKey};
});
