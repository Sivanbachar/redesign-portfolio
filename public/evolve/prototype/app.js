/* Evolve direct booking prototype. Static, no backend. All property and price data is fictional. */
(function(){
const $=(s,r=document)=>r.querySelector(s);
const IMG={ext:'img/home-exterior.jpg',liv:'img/home-living.jpg',kit:'img/home-kitchen.jpg',bed:'img/home-bedroom.jpg',tub:'img/home-hottub.jpg',a1:'img/alt-chalet.jpg',a2:'img/alt-modern.jpg',a3:'img/alt-lodge.jpg',a4:'img/alt-timber.jpg',a5:'img/alt-pines.jpg',a6:'img/alt-river.jpg',a7:'img/alt-maple.jpg',a8:'img/alt-spruce.jpg',a9:'img/alt-bear.jpg',a10:'img/alt-foxglove.jpg',a11:'img/alt-copper.jpg'};
const I={
 heart:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-9.2-8.6C1.3 8.3 3.2 5 6.4 5c2 0 3.3 1.1 4.1 2.3h3c.8-1.2 2.1-2.3 4.1-2.3 3.2 0 5.1 3.3 3.6 6.4C19 15.6 12 20 12 20z" transform="translate(0 -.5)"/></svg>',
 heartF:'<svg class="ico" viewBox="0 0 24 24" fill="#D24F45" stroke="#D24F45" stroke-width="1.8"><path d="M12 19.5s-7-4.4-9.2-8.6C1.3 7.8 3.2 4.5 6.4 4.5c2 0 3.3 1.1 4.1 2.3h3c.8-1.2 2.1-2.3 4.1-2.3 3.2 0 5.1 3.3 3.6 6.4C19 15.1 12 19.5 12 19.5z"/></svg>',
 share:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg>',
 check:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#4E9A3A" stroke-width="2.2"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 shield:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#15909E" stroke-width="1.8"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5" stroke-width="2"/></svg>',
 cal:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 user:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.5 4-5 7-5s5.8 1.5 7 5"/></svg>',
 pin:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
 mail:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
 bed:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="#15909E" stroke-width="1.8"><path d="M3 18v-7h18v7M3 15h18M5 11V7h14v4"/></svg>',
 link:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
 chat:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H9l-5 4z"/></svg>'
};
/* ---------- data (fictional) ---------- */
const HOME={name:'Ridgeline Hideaway',title:'Ridgeline Hideaway: Mountain Views, Private Hot Tub, Game Room',town:'Gatlinburg, TN',id:'000000 (example)',sleeps:6,br:3,ba:2};
const BOOKED=new Set(['2027-03-05','2027-03-06','2027-03-07','2027-03-19','2027-03-20','2027-03-21','2027-03-26','2027-03-27','2027-04-02','2027-04-03','2027-04-09','2027-04-10','2027-04-11','2027-04-23','2027-04-24']);
const CLEAN=185, DAMAGE=49, SVC=.12, TAX=.1275, MINN=2;
const key=d=>d.toISOString().slice(0,10);
const D=(s)=>{const [y,m,dd]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,dd))};
const add=(d,n)=>new Date(d.getTime()+n*864e5);
const rate=d=>{const w=d.getUTCDay();return (w===5||w===6)?389:319};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fd=d=>`${MON[d.getUTCMonth()]} ${d.getUTCDate()}`;
const fdw=d=>`${DOW[d.getUTCDay()]}, ${fd(d)}`;
const money=(n,c=true)=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:c?2:0,maximumFractionDigits:c?2:0});
const nightsOf=(a,b)=>Math.round((b-a)/864e5);
function range(a,b){return a.getUTCMonth()===b.getUTCMonth()?`${fd(a)} to ${b.getUTCDate()}`:`${fd(a)} to ${fd(b)}`}
function free(a,b){for(let d=a;d<b;d=add(d,1)){if(BOOKED.has(key(d)))return false}return true}
function quote(a,b){let r=0;for(let d=a;d<b;d=add(d,1))r+=rate(d);const svc=Math.round(r*SVC*100)/100;const tax=Math.round((r+CLEAN)*TAX*100)/100;const total=Math.round((r+CLEAN+svc+DAMAGE+tax)*100)/100;const n=nightsOf(a,b);return{r,svc,tax,total,n,avg:r/n,today:Math.round(total*.3*100)/100,rest:Math.round(total*.7*100)/100,due:add(a,-14),half:add(a,-7)}}
/* ---------- state ---------- */
const S=Object.assign({ci:'2027-03-12',co:'2027-03-15',guests:6,saved:false,shared:false,myVote:null,linesOpen:false,cmp:false,pick:null,notes:false},JSON.parse(sessionStorage.getItem('evS')||'{}'));
const save=()=>sessionStorage.setItem('evS',JSON.stringify(S));
const ci=()=>D(S.ci), co=()=>D(S.co);
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2600)}
/* ---------- notes ---------- */
const NOTES={
 search:{q:'Before. The guest is comparing homes. What they are deciding: is this the right home for us, is this the real price, and are our dates actually open.',items:['Results already show an all in total, so the number on the card must be the number on the home page. Any jump between the two breaks trust before the page loads.','Dates and group size travel with the guest into the home page so the price and calendar are personal on arrival.','Top pick chip helps guests decide faster.','Prototype scope: this screen is the entry point, not part of the redesign. Open Ridgeline Hideaway to continue.']},
 home:{q:'At the drop off. Only 10% of guests who open a home today continue to checkout. This page has to answer price, availability and fit without making anyone hunt.',items:['Total first. The all in total for their dates and group leads the panel, with taxes and fees included and the full breakdown one tap away.','Price proof sits next to the price. Booking direct is the lowest total for this home, and the comparison shows why: partner sites add their own guest fees. No promo, no discount.','Availability you can see. A live calendar with nightly prices is on the page, not hidden in a picker, with a sync timestamp so "available" is believable.','Flexible date nudge uses real nightly prices, so comparing guests can find a better fit without leaving to check other sites.','Fit check for the group: bed count against party size, answered before they ask.','Reviews from every channel this home is listed on, labeled by source, so direct does not look thinner than the partner listing.','Risk removed at the button: what is due today, Cancellation policy based on your dates, and "nothing is charged yet" sit directly under Reserve.','For the group and the not ready yet: Share with your group and Save these dates are equal secondary actions, never a dead end.']},
 share:{q:'After, for the group. More than one person usually decides. The link carries the same total, the dates and a per person split so the decision can happen in the group chat and come back here.',items:['No account needed to view or vote. Friction on the co traveler side is friction on the booking.','Per person cost is shown because that is the number groups actually negotiate on.','Questions from the group get answered from the listing details right in the thread, instead of becoming a reason to wait.','Votes notify the organizer, which creates an honest reason to return.']},
 'return':{q:'After, if they hesitate or leave. We keep the trip warm without fake urgency.',items:['Reminders only send on real changes: a vote, a price change, or nearby dates getting booked. Nothing invented to create pressure.','The return banner repeats the same total and confirms the dates are still open, so the guest picks up where they stopped instead of starting over.','One tap back to checkout with dates, guests and price already in place.','Measurement: return rate from saved trips and share links is tracked as its own funnel.']},
 checkout:{q:'After, for guests who proceed. Checkout entry must match the home page exactly, or the trust built on the previous screen is spent here.',items:['Same total, same line items, and an explicit confirmation that nothing changed since the home page.','Payment schedule and Cancellation policy based on your dates are repeated, and the dated refund timeline is shown under that line.','This is where drop off point C begins. A guest who arrives here already trusting the price should complete more often, which is a secondary metric for this test.']}
};
function notesPanel(r){const n=NOTES[r];return `<div class="notes-panel"><h4>Design notes</h4><p class="np-intro">${n.q}</p><ol>${n.items.map((t,i)=>`<li id="n${i+1}">${t}</li>`).join('')}</ol></div>`}
const pin=(n,style)=>`<span class="note-pin" style="${style}" data-n="${n}">${n}</span>`;
/* ---------- chrome ---------- */
const ROUTES=[['search','Before: results'],['home','Drop off: home page'],['share','After: group'],['return','After: they left'],['checkout','After: checkout']];
function bar(r){const i=ROUTES.findIndex(x=>x[0]===r);return `<div class="proto-bar"><span class="pb-title">Evolve case study · Prototype</span><nav class="pb-steps">${ROUTES.map((x,j)=>`<button class="pb-step ${x[0]===r?'on':''}" data-go="${x[0]}"><b>${j+1}</b>${x[1]}</button>`).join('')}</nav><span class="pb-mini"><button class="pb-btn" data-go="${ROUTES[Math.max(0,i-1)][0]}" aria-label="Previous screen">‹</button> ${i+1} of 5 <button class="pb-btn" data-go="${ROUTES[Math.min(4,i+1)][0]}" aria-label="Next screen">›</button></span><span class="pb-right"><button class="pb-notes ${S.notes?'on':''}" id="tn" type="button" aria-pressed="${S.notes?'true':'false'}">Design notes</button><a class="pb-btn" href="../" style="text-decoration:none;font-weight:500">Case study</a></span></div>`}
function head(extra=''){return `<header class="ev-head${extra?' rel':''}"><a href="#search" class="ev-wordmark">Evolve</a><div class="ev-search rel">${extra}${I.pin}<span>Gatlinburg, TN</span><span class="sep"></span><span>${range(ci(),co())}</span><span class="sep"></span><span>${S.guests} guests</span></div><nav class="ev-nav"><span>Become an Owner</span><span>Help</span><span class="keep">Favorites</span><span class="keep">Login</span></nav></header>`}
const foot=()=>`<div class="wrap foot">Prototype for a design exercise. Ridgeline Hideaway, its prices, reviews, availability and partner comparisons are fictional examples. Photos: Openverse, see CREDITS.</div>`;
/* ---------- screen 1 ---------- */
function vSearch(){const q=quote(ci(),co());
const alt=[
 {img:'a1',type:'Cabin',name:'Snowbird Chalet with Fireplace',sleeps:8,br:4,rating:'4.8 (52)',total:q.total+212.4},
 {img:'a2',type:'Cabin',name:'Laurel Creek Modern Cabin, Walk to Trails',sleeps:6,br:3,rating:'4.7 (31)',total:q.total-164.55},
 {img:'a3',type:'Condo',name:'Parkway Lodge Suite with Pool Access',sleeps:6,br:3,rating:'4.6 (19)',total:q.total-301.1},
 {img:'a4',type:'House',name:'Creekside Timber House',sleeps:8,br:4,rating:'4.8 (41)',total:q.total+122},
 {img:'a5',type:'Cabin',name:'Overlook Pines Cabin',sleeps:4,br:2,rating:'4.9 (63)',total:q.total-137},
 {img:'a6',type:'Cabin',name:'Riverbend Hideout',sleeps:6,br:3,rating:'4.7 (28)',total:q.total-38},
 {img:'a7',type:'Lodge',name:'Maple Hollow Lodge',sleeps:10,br:5,rating:'4.8 (74)',total:q.total+354},
 {img:'a8',type:'Cottage',name:'Whispering Spruce Cottage',sleeps:4,br:2,rating:'4.6 (22)',total:q.total-231},
 {img:'a9',type:'House',name:'Bear Gap Mountain House',sleeps:8,br:4,rating:'4.9 (55)',total:q.total+184},
 {img:'a10',type:'Condo',name:'Foxglove Inn Suite',sleeps:4,br:2,rating:'4.5 (17)',total:q.total-338},
 {img:'a11',type:'Cabin',name:'Copper Lantern Cabin',sleeps:6,br:3,rating:'4.8 (39)',total:q.total+73}
];
return `${head(pin(2,'left:-10px;top:-8px'))}<main class="wrap"><div class="res-top rel">${pin(3,'left:-8px;top:4px')}<h1>Gatlinburg vacation rentals</h1><span style="font-size:14px;color:var(--ink2)">${range(ci(),co())} · ${S.guests} guests · 12 homes match</span></div>
<div class="res-filters"><span class="chip on">Total price, all in</span><span class="chip">Hot tub</span><span class="chip">3+ bedrooms</span><span class="chip">Pets allowed</span><span class="chip">Mountain view</span></div>
<div class="res-grid"><a class="card target rel" href="#home">${pin(1,'left:-8px;top:-8px')}<div class="ph" style="background-image:url(${IMG.ext})"><span class="pick rel">${pin(4,'left:-16px;top:-8px')}Top pick</span><span class="heart">${S.saved?I.heartF:I.heart}</span></div><div class="meta"><div class="s">House · Sleeps 6 · 3 BR</div><div class="t">${HOME.name}: Mountain Views, Private Hot Tub</div><div class="s"><span class="stars">★</span> 4.9 (86)</div><div class="p"><b>${money(q.total)} total</b><small>${q.n} nights, includes taxes and fees</small></div></div></a>
${alt.map(a=>`<div class="card"><div class="ph" style="background-image:url(${IMG[a.img]})"><span class="heart">${I.heart}</span></div><div class="meta"><div class="s">${a.type} · Sleeps ${a.sleeps} · ${a.br} BR</div><div class="t">${a.name}</div><div class="s"><span class="stars">★</span> ${a.rating}</div><div class="p"><b>${money(a.total)} total</b><small>${q.n} nights, includes taxes and fees</small></div></div></div>`).join('')}</div></main>${foot()}`}
/* ---------- calendar ---------- */
function month(y,m){const first=new Date(Date.UTC(y,m,1));const days=new Date(Date.UTC(y,m+1,0)).getUTCDate();const a=ci(),b=co();let h=`<div class="month"><h3>${MONL[m]} ${y}</h3><div class="cal">${['S','M','T','W','T','F','S'].map(x=>`<span class="dow">${x}</span>`).join('')}`;for(let i=0;i<first.getUTCDay();i++)h+='<span></span>';
const today=D('2027-03-01');
for(let d=1;d<=days;d++){const dt=new Date(Date.UTC(y,m,d));const k=key(dt);const booked=BOOKED.has(k);let cls='';
 if(!S.pick){if(+dt===+a)cls='start';else if(+dt===+b)cls='end';else if(dt>a&&dt<b)cls='in'}else if(+dt===+D(S.pick))cls='start';
 let dis=booked||dt<today;
 if(S.pick&&dt>D(S.pick)&&free(D(S.pick),dt)&&nightsOf(D(S.pick),dt)>=MINN)dis=false; else if(S.pick&&dt<=D(S.pick))dis=dis;
 if(S.pick&&dt>D(S.pick)&&!free(D(S.pick),dt))dis=true;
 const r=rate(dt);h+=`<button class="day ${cls} " data-d="${k}" ${dis?'disabled':''} aria-label="${fdw(dt)}${booked?' booked':''}">${d}<small>${booked?'':'$'+r}</small></button>`}
return h+'</div></div>'}
function nudge(){const a=ci(),b=co(),n=nightsOf(a,b),q=quote(a,b);let best=null;for(let o=-4;o<=4;o++){if(!o)continue;const s=add(a,o),e=add(s,n);if(s<D('2027-03-01')||!free(s,e))continue;const qq=quote(s,e);if(q.total-qq.total>=40&&(!best||qq.total<best.q.total))best={s,e,q:qq}}
 if(!best)return `<div class="flex-nudge"><span>${I.check} You have the best value nights for a ${n} night stay this week.</span></div>`;
 return `<div class="flex-nudge"><span>Flexible? <b>${fdw(best.s)} to ${fdw(best.e)}</b> is the same ${n} nights for <b>${money(q.total-best.q.total)} less</b>, based on weeknight rates.</span><button class="btn btn-line btn-sm" data-switch="${key(best.s)}|${key(best.e)}">Switch dates</button></div>`}
/* ---------- screen 2 ---------- */
function panel(){const a=ci(),b=co(),q=quote(a,b),ok=free(a,b)&&!S.pick;
return `<aside class="panel rel" id="panel">${pin(1,'left:-10px;top:14px')}<div class="panel-top"><div class="total">${money(q.total)} <small>total</small></div><div class="allin">For ${q.n} nights and ${S.guests} guests. Includes all taxes and fees.</div><div style="font-size:13px;margin-top:2px;color:var(--ink2)">${money(q.avg,false)} average per night before fees</div>
<div class="proof rel">${pin(2,'right:-6px;top:6px')}${I.shield}<div><b>This is the lowest total for this home.</b> Booking on evolve.com skips the extra guest fees partner sites add. <button id="cmpBtn">${S.cmp?'Hide comparison':'See the comparison'}</button>
${S.cmp?`<div class="compare"><table><tr class="direct"><td>evolve.com, direct</td><td>${money(q.total)}</td></tr><tr><td>Partner site A</td><td>${money(q.total+Math.round(q.r*.142))}</td></tr><tr><td>Partner site B</td><td>${money(q.total+Math.round(q.r*.105))}</td></tr></table><div class="fine">Same home, same dates, same guests. Checked today at 3:52 PM ET. Prototype values for illustration.</div></div>`:''}</div></div></div>
<div class="panel-body"><div class="field2"><button class="field" data-scroll="avail">${I.cal}<span><span class="lbl">Check in</span>${fdw(a)}</span></button><button class="field" data-scroll="avail"><span><span class="lbl">Check out</span>${fdw(b)}</span></button></div>
<button class="field" id="gBtn">${I.user}<span><span class="lbl">Guests</span>${S.guests} guests</span><span style="margin-left:auto;font-size:12px;color:var(--teal-d)">Change</span></button>
<div class="avail rel ${ok?'':'bad'}">${pin(3,'left:-34px;top:-2px')}${ok?`Your dates are open. Availability synced 2 min ago.`:'Pick a check out date on the calendar.'}</div>
<button class="toggle-lines" id="linesBtn">${S.linesOpen?'Hide':'Show'} price breakdown</button>
${S.linesOpen?`<div class="lines"><div><span>${q.n} nights</span><span>${money(q.r)}</span></div><div><span>Cleaning fee</span><span>${money(CLEAN)}</span></div><div><span>Guest service fee</span><span>${money(q.svc)}</span></div><div><span>Damage protection</span><span>${money(DAMAGE)}</span></div><div><span>Taxes</span><span>${money(q.tax)}</span></div><div class="tot"><span>Total</span><span>${money(q.total)}</span></div></div>`:''}
<button class="btn btn-cta" data-go="checkout" ${ok?'':'disabled style="opacity:.5"'}>Reserve</button>
<p class="after-cta rel">${pin(7,'left:-12px;top:0')}<b>You won't be charged yet.</b> Cancellation policy based on your dates</p>
<div class="sched"><div>Due when you book<span>30% of total</span></div><div style="text-align:right"><b>${money(q.today)}</b></div></div><div class="sched" style="border:0;padding-top:4px;margin-top:0"><div>Due ${fd(q.due)}<span>Remaining balance</span></div><div style="text-align:right"><b>${money(q.rest)}</b></div></div>
<div class="secondary rel">${pin(8,'left:-12px;top:-8px')}<button class="btn btn-line" id="shareBtn">${I.share} Share trip</button><button class="btn btn-line" id="saveBtn">${S.saved?I.heartF+' Saved':I.heart+' Save dates'}</button></div>
<div class="save-hint">${S.saved?'We will email you only if the price or availability changes.':'Not ready yet? Save, and we will tell you if the price or these dates change.'}</div></div></aside>`}
function vHome(){const q=quote(ci(),co());
return `${head()}<div class="gallery"><div style="background-image:url(${IMG.ext})"></div><div style="background-image:url(${IMG.tub})"></div><div style="background-image:url(${IMG.liv})"></div><div style="background-image:url(${IMG.kit})"></div><div class="more" style="background-image:url(${IMG.bed})"><span>View all 32 images</span></div></div>
<main class="wrap pdp"><div><a class="crumb" href="#search">‹ Back to Gatlinburg results</a><div class="title-row"><span class="tag">House</span></div><h1>${HOME.title}</h1><div class="facts"><span>${HOME.town}</span><span>Sleeps 6</span><span>3 bedrooms</span><span>2 bathrooms</span><span>Hot tub</span></div>
<div class="rating-row rel">${pin(6,'left:-34px;top:0')}<span class="stars">★★★★★</span><b>4.9</b><a href="#reviews" data-scroll="reviews">86 verified reviews</a><span class="src-chips"><span class="src-chip">Evolve 31</span><span class="src-chip">Vrbo 38</span><span class="src-chip">Airbnb 17</span></span></div>
<div class="mobile-panel"></div>
<section class="sec rel">${pin(5,'left:-34px;top:28px')}<h2>Will it work for your group?</h2><p class="sub">Based on ${S.guests} guests.</p><div class="fit"><div>${I.bed}<b>Bedroom 1</b>King bed, private bath</div><div>${I.bed}<b>Bedroom 2</b>King bed</div><div>${I.bed}<b>Bedroom 3</b>King bed</div></div>
<div class="fit-sum">${I.check}<span>${S.guests<=6?`Everyone in your group of ${S.guests} gets a bed. Two bathrooms. Paved road, no 4WD needed outside rare ice.`:`This home sleeps 6. Your group of ${S.guests} is over the limit.`}</span></div></section>
<section class="sec rel" id="avail">${pin(3,'left:-34px;top:28px')}<div class="cal-head"><div><h2>Availability</h2><p class="sub" style="margin:0">Nightly rates shown before fees. ${MINN} night minimum.</p></div><span class="cal-status">Live calendar, synced 2 min ago</span></div>
<div class="cal-wrap">${month(2027,2)}${month(2027,3)}</div><div class="cal-msg" id="calmsg">${S.pick?`Check in ${fdw(D(S.pick))}. Now pick your check out date.`:''}</div>
<div class="cal-legend"><span><i style="background:var(--teal-dd)"></i>Your dates</span><span><i style="background:#fff;border:1px solid #B8C4C5"></i>Open</span><span style="text-decoration:line-through;color:#97A6A8">12</span><span>Booked</span><span>$319</span><span>Nightly rate</span></div>
<div class="rel">${pin(4,'left:-34px;top:20px')}${nudge()}</div></section>
<section class="sec"><h2>Cancellation policy based on your dates</h2><div class="tl"><div><b>Until ${fd(q.due)}</b>Full refund</div><div><b>Until ${fd(q.half)}</b>50% refund</div><div><b>After ${fd(q.half)}</b>No refund</div></div></section>
<section class="sec" id="reviews"><h2>What guests say</h2><p class="sub">Every review is from a completed stay at this home, wherever it was booked.</p><div class="review"><div><div class="who"><span>Renee, Feb 2026</span><span class="src">Stayed via Vrbo</span></div>Hot tub view at sunrise was worth the trip. Six of us never felt on top of each other.</div><div><div class="who"><span>Tom, Jan 2026</span><span class="src">Booked on Evolve</span></div>Price was exactly what we saw when we booked. Check in code arrived three days before.</div></div></section>
<section class="sec"><h2>Still deciding?</h2><p class="sub">Ask about the home and get an answer from the Evolve team.</p><button class="btn btn-line">${I.chat} Ask a question</button></section>
</div>${panel()}</main>${foot()}
<div class="mbar"><div class="t">${money(q.total)} total<small>${range(ci(),co())} · Taxes and fees included</small></div><button class="btn btn-cta" data-go="checkout">Reserve</button></div>`}
/* ---------- share sheet ---------- */
function shareSheet(){const q=quote(ci(),co());return `<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-label="Share this trip"><div class="sheet-h"><h2>Share with your group</h2><button class="x" id="closeS" aria-label="Close">×</button></div><div class="sheet-b">
<div class="share-card"><div class="ph" style="background-image:url(${IMG.ext})"></div><div class="in"><b>${HOME.name}</b>${range(ci(),co())} · ${S.guests} guests<br><b style="margin-top:6px">${money(q.total)} total</b>About ${money(q.total/S.guests,false)} per person, all in</div></div>
<div class="share-opts"><button class="btn btn-line btn-sm" data-copy>${I.link} Copy link</button><button class="btn btn-line btn-sm" data-copy>${I.chat} Text</button><button class="btn btn-line btn-sm" data-copy>${I.mail} Email</button></div>
<label class="check"><input type="checkbox" checked> Let my group vote and ask questions. No account needed.</label><label class="check"><input type="checkbox" checked> Tell me when someone votes or the price changes.</label>
<div class="link-row"><input readonly value="evolve.com/t/ridgeline-mar12"><button class="btn btn-teal btn-sm" data-copy>Copy</button></div>
<button class="btn btn-line" style="width:100%;margin-top:14px" data-go="share">Preview what your group sees ›</button></div></div></div>`}
/* ---------- screen 3 ---------- */
function vShare(){const q=quote(ci(),co());const v=S.myVote;
const people=[['Dana','D','#0A3F46','in','Organizer'],['Marcus','M','#15909E','in',''],['Priya','P','#7E3F98','maybe','Is the hot tub private? And can we get up the road without 4WD?'],['Jordan','J','#4E9A3A',v||'wait',''],['Lee','L','#A36A10','wait',''],['Sam','S','#3E5A5E','wait','']];
return `${head()}<main class="wrap group"><div><div class="inv"><span class="av" style="background:#0A3F46">D</span><span><b>Dana shared a trip with you.</b> Vote and ask questions here. The price and dates are checked live every time this page opens.</span></div>
<div class="trip-card rel">${pin(2,'left:-10px;top:-10px')}<div class="ph" style="background-image:url(${IMG.tub})"></div><div class="in"><span class="eyebrow">Gatlinburg, TN</span><h2>${HOME.title}</h2><div class="facts" style="font-size:14px"><span>${range(ci(),co())}</span><span>${q.n} nights</span><span>Sleeps 6</span><span>3 king beds</span></div>
<div class="money"><div><b>${money(q.total)}</b><span>Total for the group, taxes and fees included</span></div><div><b>${money(q.total/S.guests)}</b><span>Per person if split ${S.guests} ways</span></div></div>
<div class="avail" style="margin-top:14px">Dates still open as of 2 min ago</div><a href="#home">See the full home page ›</a></div></div></div>
<aside><div class="votes rel">${pin(1,'left:-10px;top:-10px')}<h3>Who's in</h3>${people.map(p=>`<div class="vote"><span class="av" style="background:${p[2]}">${p[1]}</span><div style="flex:1"><b>${p[0]}</b><span class="pill ${p[3]}">${p[3]==='in'?'In':p[3]==='maybe'?'Maybe':p[3]==='out'?'Out':'Not voted'}</span>${p[4]&&p[0]!=='Dana'?`<div style="font-size:13.5px;margin-top:2px">${p[4]}</div><div class="reply rel">${pin(3,'left:-30px;top:4px')}<b>From the listing:</b> Yes, the hot tub is private, on the lower deck. The road is paved, and 4WD is only needed in rare ice.</div>`:''}${p[0]==='Dana'?'<div style="font-size:12.5px;color:var(--ink2)">Organizer</div>':''}</div></div>`).join('')}
<p style="font-size:13px;margin:14px 0 4px;font-weight:600">You are viewing as Jordan. Are you in?</p><div class="vote-btns"><button class="btn btn-line btn-sm ${v==='in'?'on':''}" data-vote="in">I'm in</button><button class="btn btn-line btn-sm ${v==='maybe'?'on':''}" data-vote="maybe">Maybe</button><button class="btn btn-line btn-sm ${v==='out'?'on':''}" data-vote="out">Not this one</button></div></div>
<div class="rel" style="margin-top:14px">${pin(4,'left:-10px;top:-6px')}<button class="btn btn-line" style="width:100%" data-go="return">Next: what Dana sees after leaving ›</button><p class="after-cta">Dana gets a note when you vote. Only Dana can reserve.</p></div></aside></main>${foot()}`}
/* ---------- screen 4 ---------- */
function vReturn(){const q=quote(ci(),co());const v=S.myVote||'in';const nin=2+(v==='in'),nmay=1+(v==='maybe'),nout=v==='out'?1:0,nwait=2;const vt=`${nin} in, ${nmay} maybe${nout?', 1 out':''}, ${nwait} waiting`;const subj=v==='in'?'Jordan is in.':v==='maybe'?'Jordan voted maybe.':'Jordan voted.';const who=v==='in'?'Jordan and Marcus are in':'Marcus is in';return `${head()}<main class="wrap ret"><div class="rel">${pin(1,'left:-10px;top:14px')}<p class="lab">Dana left without booking. Next morning, email</p><div class="mail"><div class="mail-meta"><b>Evolve</b> &lt;trips@evolve.com&gt;<br>Subject: <b>${subj} Your Gatlinburg dates are still open.</b></div><div class="mail-body"><div class="ev-wordmark ev-wordmark--mail">Evolve</div><h2>Your group is deciding on ${HOME.name}</h2><p style="font-size:14px;margin:0">Here is what changed since you looked yesterday, and what did not.</p>
<div class="changes"><div><span>Votes</span><b>${vt}</b></div><div><span>Your dates, ${range(ci(),co())}</span><b class="ok">Still open</b></div><div><span>Total, taxes and fees included</span><b>${money(q.total)} · unchanged</b></div><div><span>Nearby dates</span><b>Mar 19 to 22 was just booked</b></div></div>
<button class="btn btn-cta" data-go="home">Pick up where you left off</button><p style="font-size:12px;color:var(--ink2);margin:12px 0 0">You get this because you saved these dates. We only write when something real changes. <a href="#">Stop these emails</a></p></div></div></div>
<div class="rel">${pin(2,'left:-10px;top:14px')}<p class="lab">She taps through. Return state on the home page</p><div class="device"><div class="ph" style="background-image:url(${IMG.ext})"></div><div class="in"><div class="banner rel">${I.check}<div><b>Welcome back, Dana.</b> ${range(ci(),co())} is still open and your total is unchanged at ${money(q.total)}. ${who}, Priya asked about the hot tub and got an answer.</div></div>
<h2 style="font-size:20px;margin:16px 0 4px">${HOME.title}</h2><div class="facts" style="font-size:14px"><span>${S.guests} guests</span><span>${range(ci(),co())}</span></div>
<div class="rel" style="margin-top:16px">${pin(3,'left:-10px;top:-8px')}<button class="btn btn-cta" data-go="checkout">Reserve for the group</button><p class="after-cta"><b>You won't be charged yet.</b> Cancellation policy based on your dates</p></div>
<div class="rel" style="margin-top:10px">${pin(4,'left:-10px;top:-6px')}<button class="btn btn-line" style="width:100%" data-go="share">See the group's votes</button></div></div></div></div></main>${foot()}`}
/* ---------- screen 5 ---------- */
function vCheckout(){const q=quote(ci(),co());return `${head()}<main class="wrap co"><div><a class="crumb" href="#home">‹ Back to the home</a><div class="steps"><span class="on"><i>1</i>Your trip</span><span><i>2</i>Payment</span><span><i>3</i>Confirmed</span></div><h1 style="font-size:26px;margin-bottom:6px">Confirm and book</h1><p style="font-size:14px;color:var(--ink2);margin:0 0 20px">Two short steps. Price and availability are checked again before you pay.</p>
<div class="form"><label>First name<input value="Dana"></label><label>Last name<input placeholder=""></label><label>Email<input placeholder="you@email.com"></label><label>Phone<input placeholder="For check in details"></label><label class="full">Who's coming<input value="${S.guests} guests, including you"></label></div>
<div class="rel" style="margin-top:22px">${pin(2,'left:-34px;top:0')}<h2 style="font-size:19px;margin-bottom:8px">Cancellation policy based on your dates</h2><div class="tl"><div><b>Until ${fd(q.due)}</b>Full refund</div><div><b>Until ${fd(q.half)}</b>50% refund</div><div><b>After ${fd(q.half)}</b>No refund</div></div></div>
<button class="btn btn-cta" style="margin-top:26px;max-width:360px" id="toPay">Continue to payment</button>
<div class="endnote rel">${pin(3,'left:-34px;top:12px')}<b>End of prototype.</b> Payment and confirmation are drop off point C and out of scope here. This flow should still lift C, because guests now arrive at checkout already sure of the price and dates. <a href="../#measure">See how I would measure it ›</a></div></div>
<aside class="sumcard rel">${pin(1,'left:-10px;top:-10px')}<div class="head"><div class="ph" style="background-image:url(${IMG.ext})"></div><div style="font-size:13.5px"><b style="font-size:14.5px">${HOME.name}</b><br>${HOME.town}<br>${fdw(ci())} to ${fdw(co())}<br>${S.guests} guests</div></div><div class="body"><div class="same">${I.check} Same total you saw on the home page</div>
<div class="lines"><div><span>${q.n} nights</span><span>${money(q.r)}</span></div><div><span>Cleaning fee</span><span>${money(CLEAN)}</span></div><div><span>Guest service fee</span><span>${money(q.svc)}</span></div><div><span>Damage protection</span><span>${money(DAMAGE)}</span></div><div><span>Taxes</span><span>${money(q.tax)}</span></div><div class="tot"><span>Total</span><span>${money(q.total)}</span></div></div>
<div class="sched"><div>Due today<span>30% of total</span></div><b>${money(q.today)}</b></div><div class="sched" style="border:0;margin-top:0;padding-top:4px"><div>Due ${fd(q.due)}<span>Remaining balance</span></div><b>${money(q.rest)}</b></div></div></aside></main>${foot()}`}
/* ---------- render ---------- */
const VIEWS={search:vSearch,home:vHome,share:vShare,'return':vReturn,checkout:vCheckout};
function route(){const r=(location.hash.slice(1)||'search').split('?')[0];return VIEWS[r]?r:'search'}
function render(keep){const r=route();const y=window.scrollY;document.body.classList.toggle('notes',!!S.notes);
$('#app').innerHTML=bar(r)+VIEWS[r]()+notesPanel(r)+(S.sheet&&r==='home'?shareSheet():'')+'<div class="toast" id="toast"></div>';
if(r==='home'&&window.innerWidth<=960){const p=$('#panel'),m=$('.mobile-panel');if(p&&m)m.appendChild(p)}
if(keep)window.scrollTo(0,y);else window.scrollTo(0,0);document.title=`${ROUTES.find(x=>x[0]===r)[1]} · Evolve prototype`}
document.addEventListener('click',e=>{const t=e.target.closest('button,a,[data-n]');if(!t)return;
 if(t.dataset.n){S.notes=true;save();render(true);document.querySelectorAll('.notes-panel li').forEach(li=>li.classList.toggle('hl',li.id==='n'+t.dataset.n));return}
 if(t.dataset.go){e.preventDefault();S.sheet=false;save();location.hash=t.dataset.go;return}
 if(t.id==='tn'){S.notes=!S.notes;save();render(true);return}
 if(t.id==='cmpBtn'){S.cmp=!S.cmp;save();render(true);return}
 if(t.id==='linesBtn'){S.linesOpen=!S.linesOpen;save();render(true);return}
 if(t.id==='saveBtn'){S.saved=!S.saved;save();render(true);toast(S.saved?'Saved. We will only email you if something changes.':'Removed from saved');return}
 if(t.id==='shareBtn'){S.sheet=true;save();render(true);return}
 if(t.id==='closeS'){S.sheet=false;save();render(true);return}
 if(t.dataset.copy!==undefined){toast('Link copied. Anyone with it can view and vote.');return}
 if(t.id==='gBtn'){S.guests=S.guests>=8?4:S.guests+1;save();render(true);toast(`${S.guests} guests. Price and fit updated.`);return}
 if(t.dataset.vote){S.myVote=t.dataset.vote;save();render(true);toast('Vote sent to Dana');return}
 if(t.dataset.switch){const [a,b]=t.dataset.switch.split('|');S.ci=a;S.co=b;S.pick=null;save();render(true);toast(`Dates changed to ${range(D(a),D(b))}`);return}
 if(t.dataset.scroll){e.preventDefault();document.getElementById(t.dataset.scroll).scrollIntoView({behavior:'smooth',block:'start'});return}
 if(t.id==='toPay'){toast('End of prototype. Payment is drop off point C.');return}
 if(t.dataset.d){const d=t.dataset.d;if(!S.pick){S.pick=d}else{if(D(d)>D(S.pick)&&free(D(S.pick),D(d))&&nightsOf(D(S.pick),D(d))>=MINN){S.ci=S.pick;S.co=d;S.pick=null;toast(`Dates set: ${range(ci(),co())}. Total updated.`)}else{S.pick=BOOKED.has(d)?null:d}}save();render(true);return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sheet){S.sheet=false;save();render(true)}});
window.addEventListener('hashchange',()=>render(false));
render(false);
})();
