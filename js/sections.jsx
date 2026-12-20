const { Button, BigNumber, Footer, Input } = window.PissCancerOffDesignSystem_99f843;
const wrap = m => ({maxWidth:720,margin:'0 auto',padding:m?'40px 16px':'64px 32px'});
const H2 = ({m,children}) => <h2 style={{fontSize:m?28:36,lineHeight:1.15,fontWeight:600,marginBottom:20}}>{children}</h2>;
const P = ({size,children}) => <p style={{fontSize:size||18,lineHeight:size?1.5:1.55,maxWidth:'65ch',marginBottom:16}}>{children}</p>;
function Cause({mobile}){ return <section id="overview" style={wrap(mobile)}>
  <H2 m={mobile}>The overview</H2>
  <P>Bladder cancer is the sixth most common cancer in the US yet also one of the least funded. My Uncle Dave is fighting it right now, spending 5 days a week in Radiation and Chemotherapy.</P>
  <P>I'm not suffering like my Uncle Dave is. In fact, around the same time as his diagnosis I was fortunate enough to be making a decision to run the Southern Tour Ultra, a 100-mile ultramarathon in Wilmington, NC.</P>
  <P>At first I felt guilty that I got to make a decision to run 100 miles while my uncle prayed for his life, but I quickly realized that guilt alone wouldn't help anything. With thousands of miles to run in preparation for my upcoming ultra, I thought, "What better opportunity than to be a moving billboard for what's important to me?".</P>
  <P>I start my ultramarathon at 12pm on January 15th, 2027, and am hoping to finish within 24 hours. Until then I'm training six days a week. <strong>If you see me running around in that ugly yellow shirt, that was on purpose. Please say hi.</strong></P>
</section>; }
const H3 = ({m,id,divider,children}) => <h3 id={id} style={{fontSize:m?22:26,lineHeight:1.2,fontWeight:600,marginBottom:14,...(divider?{marginTop:36,paddingTop:28,borderTop:'1px solid var(--color-border)'}:{marginTop:8})}}>{children}</h3>;
function Give({mobile, givingUrl, wwpUrl, onDonate}){ const gp=mobile?14:undefined; // smaller paragraphs on phones so the UNC donate button shows when you land here
  return <section id="give" style={wrap(mobile)}>
  <H2 m={mobile}>Ways to give</H2>
  <H3 m={mobile} id="pledge">The pledge</H3>
  <P size={gp}>Pledge an amount per mile. Whether that's a dime or a dollar, anything helps me push to the finish. You only pay for the miles I actually finish inside my 24-hour goal. Cover all 100 and a $1 pledge turns into $100. I'll follow up with everyone who pledged once the ultramarathon is done, and you can decide whether you'd like your money to go to bladder cancer research or the Wounded Warrior Project.</P>
  <Button variant="donate" fullWidth={mobile} onClick={()=>onDonate('pledge')}>Join the pledge</Button>
  <H3 m={mobile} id="charity" divider>Donate through the UNC Health Foundation</H3>
  <P size={gp}>Tax-deductible donations go through the UNC Health Foundation, a registered 501(c)(3), and support the Matthew I. Milowsky, MD Fund for Genitourinary Oncology.</P>
  <Button variant="donate" fullWidth={mobile} href={givingUrl} target="_blank" rel="noopener">Donate (tax-deductible)</Button>
  {/* Shown only once wwpUrl is set in data.js, so the live site never has a donate button with no link. */}
  {wwpUrl && <>
  <H3 m={mobile} id="veterans" divider>Donate through Wounded Warrior Project</H3>
  <P size={gp}>Tax-deductible donations go directly to Wounded Warrior Project, a registered 501(c)(3) nonprofit that has been serving post-9/11 wounded veterans, their families and their caregivers since 2003.</P>
  <Button variant="donate" fullWidth={mobile} href={wwpUrl} target="_blank" rel="noopener">Donate (tax-deductible)</Button>
  </>}
  <H3 m={mobile} id="venmo" divider>Quick and easy (Venmo)</H3>
  <P size={gp}>I am accepting Venmo donations as a quick and easy way to donate. In your Venmo description please specify where you'd like your money to go, whether that is the UNC Health Foundation or the Wounded Warrior Project.</P>
  <Button variant="secondary" fullWidth={mobile} onClick={()=>onDonate('venmo')}>Venmo @BlakeAnderson3</Button>
</section>; }
function Countdown({mobile, target}){
  const t=new Date(target).getTime();
  const [now,setNow]=React.useState(()=>Date.now());
  React.useEffect(()=>{ const id=setInterval(()=>setNow(Date.now()),1000); return ()=>clearInterval(id); },[]);
  const left=Math.max(0,t-now); const s=Math.floor(left/1000);
  const parts=[[Math.floor(s/86400),'days'],[Math.floor(s/3600)%24,'hours'],[Math.floor(s/60)%60,'minutes'],[s%60,'seconds']];
  const pad=n=>String(n).padStart(2,'0');
  return <div style={{marginTop:36,padding:mobile?'20px 16px':'24px 28px',background:'var(--pco-navy-deep)',borderRadius:6,color:'#fff'}}>
    <div style={{fontSize:14,lineHeight:1.4,color:'rgba(255,255,255,.75)',marginBottom:12}}>{left>0?'Countdown to the 100 miler on January 15th':'The run has started. Follow along on Strava.'}</div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:mobile?8:16}}>
      {parts.map(([v,l])=><div key={l}><div style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:mobile?36:56,lineHeight:1,color:'#fff'}}>{l==='days'?v:pad(v)}</div><div style={{fontSize:13,color:'rgba(255,255,255,.75)',marginTop:6}}>{v===1?l.slice(0,-1):l}</div></div>)}
    </div>
  </div>;
}
// Training-stat diagrams. Both read the same strings the tiles show (e.g. "1,995.8"), so the nightly COROS update moves them too.
const USA_MILES=2800;     // roughly coast to coast across the lower 48
const EVEREST_FT=29032;   // summit height above sea level
const statNum = v => parseFloat(String(v==null?'':v).replace(/,/g,''))||0;
const figNote={fontSize:14,lineHeight:1.45,color:'var(--color-text-muted)'};
// Outline of the lower 48 states in a 600x372 box (generated from US Census state shapes, simplified).
const USA_PATH="M486,288L491,301L496,310L502,317L503,324L512,338L514,344L514,357L513,357L512,365L504,367L500,359L494,358L491,351L485,346L477,336L481,331L477,329L478,332L475,331L474,326L476,323L475,316L473,313L470,313L465,309L461,304L456,301L453,302L444,310L440,310L440,306L432,302L423,301L412,303L409,304L406,298L404,303L401,303L395,303L387,307L384,309L386,312L388,308L390,311L389,314L386,315L388,318L392,319L393,324L384,320L380,323L377,320L372,324L365,321L361,315L358,313L353,318L342,315L334,316L330,317L322,321L323,316L319,317L321,322L323,322L314,329L304,334L294,342L295,340L301,336L296,335L296,338L291,340L293,340L288,351L287,358L288,363L291,370L288,372L283,369L278,369L274,366L266,363L264,357L262,354L262,348L257,343L256,340L252,336L247,324L238,313L231,313L228,311L223,313L220,320L216,323L204,317L200,313L198,308L198,304L195,297L190,294L184,286L181,284L178,279L157,277L157,283L146,282L122,278L80,253L81,250L52,247L51,245L52,238L50,235L44,227L41,226L41,222L38,222L33,218L30,214L20,210L19,208L21,200L16,191L11,177L14,173L9,166L10,157L13,163L12,155L10,157L6,153L7,149L2,137L4,124L1,117L1,114L5,109L9,101L10,93L9,91L10,84L10,80L17,70L25,50L30,36L34,36L29,34L33,28L31,27L32,23L32,11L31,6L33,3L38,8L46,12L49,12L49,15L45,19L51,16L50,18L47,25L50,24L51,17L54,15L52,11L53,11L54,4L52,3L53,0L106,14L115,16L229,33L295,36L315,36L315,30L318,32L320,40L327,41L328,43L332,41L336,41L340,43L342,46L343,45L348,47L350,49L356,45L358,48L364,47L369,48L365,51L360,53L355,58L351,62L345,67L346,68L351,67L356,64L359,65L357,69L359,68L362,69L368,65L372,65L383,55L388,55L383,59L381,62L382,65L383,63L389,63L392,68L400,68L405,64L411,64L416,62L416,66L420,66L424,64L426,70L428,71L431,70L432,72L426,72L423,73L420,72L419,74L417,73L412,72L410,74L405,75L404,77L400,79L402,77L397,77L392,88L389,94L389,97L394,91L397,85L398,88L394,96L394,102L392,106L393,109L391,116L393,126L393,129L397,137L401,138L405,136L407,134L410,125L409,117L405,108L405,103L407,98L406,93L411,89L412,85L413,91L415,89L415,84L419,81L417,79L420,75L426,77L427,79L433,80L436,85L435,86L437,89L437,94L435,99L432,100L432,104L435,106L438,100L442,98L445,101L449,112L449,118L446,118L443,128L441,132L447,135L447,133L452,136L456,133L459,133L466,127L471,124L478,119L484,113L487,110L483,103L489,100L497,100L499,100L505,99L510,94L511,94L511,88L509,87L509,84L512,81L517,73L521,69L536,66L554,61L554,58L557,56L560,57L560,52L563,46L562,40L562,34L567,21L569,21L571,24L576,20L582,23L588,42L591,42L592,46L596,47L599,51L597,54L595,58L593,57L591,61L587,64L587,67L583,64L583,61L581,70L574,74L571,79L569,87L569,90L572,92L569,97L574,100L576,104L583,104L576,108L575,105L571,110L570,107L569,107L567,106L568,112L564,114L553,118L546,124L557,121L560,118L563,120L552,128L545,131L543,129L543,129L542,132L545,133L546,142L544,147L539,156L539,153L531,150L531,148L530,148L531,147L531,150L534,155L538,158L540,163L539,170L536,175L535,183L533,183L533,177L535,172L532,173L532,169L528,169L526,166L529,164L524,161L525,154L522,156L523,165L525,171L521,170L518,168L516,170L516,165L516,170L518,169L519,171L523,171L528,174L528,181L530,186L529,189L534,187L537,192L535,193L537,197L529,203L539,201L541,206L537,210L527,210L534,212L531,218L535,215L537,216L535,222L533,221L529,222L524,227L521,231L520,236L514,237L508,244L506,251L500,258L494,261L495,263L490,268L488,273L487,281L486,282Z";
function MilesAcross({mobile, miles}){
  const n=statNum(miles); if(!(n>0)) return null;
  const pct=Math.min(1,n/USA_MILES), x=pct*600, shown=Math.round(pct*100);
  const title=pct>=1?'All the way across the USA':shown+'% of the way across the USA';
  const labelPos=pct>.82?{right:0}:pct<.18?{left:0}:{left:(pct*100)+'%',transform:'translateX(-50%)'};
  return <div>
    <H3 m={mobile} divider>{title}</H3>
    <P size={mobile?16:undefined}>{miles} miles run in training. Coast to coast across the United States is roughly {USA_MILES.toLocaleString('en-US')} miles.</P>
    <div style={{maxWidth:600,marginTop:8}}>
      <div style={{position:'relative',height:24}}><span style={{position:'absolute',bottom:6,whiteSpace:'nowrap',fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,lineHeight:1,color:'var(--pco-ink)',...labelPos}}>{miles} mi</span></div>
      <svg viewBox="0 0 600 372" role="img" aria-label={miles+' miles run, about '+shown+' percent of the roughly '+USA_MILES.toLocaleString('en-US')+' miles across the United States'} style={{display:'block',width:'100%',height:'auto',overflow:'visible'}}>
        <defs><clipPath id="pco-usa-run"><rect x="0" y="0" width={x} height="372" /></clipPath></defs>
        <path d={USA_PATH} fill="var(--pco-line)" />
        <path d={USA_PATH} fill="var(--pco-navy)" clipPath="url(#pco-usa-run)" />
        {pct<1 && <line x1={x} x2={x} y1="2" y2="372" stroke="var(--pco-ink)" strokeWidth="3" strokeLinecap="round" />}
      </svg>
      <div style={{display:'flex',justifyContent:'space-between',gap:16,marginTop:10,...figNote}}><span>Pacific coast</span><span style={{textAlign:'right'}}>Atlantic coast, ~{USA_MILES.toLocaleString('en-US')} mi</span></div>
    </div>
  </div>;
}
// One mountain in a 200x120 box, summit at the top centre, plus its snow cap.
const PEAK="M0,120L38,70L55,84L100,0L128,46L142,34L200,120Z", SNOW="M100,0L114,25L107,21L100,30L93,20L87,26Z";
function EverestStack({mobile, feet}){
  const ft=statNum(feet); if(!(ft>0)) return null;
  const ratio=ft/EVEREST_FT, count=Math.max(1,Math.ceil(ratio-1e-9));
  const h=Math.min(mobile?100:128, Math.floor(440/count)), w=Math.round(h*200/120), top=28, total=count*h;
  const yOf=k=>top+total-k*h; // pixel height of k Everests above the base
  const times=ratio>=10?Math.round(ratio):Math.round(ratio*10)/10;
  const row={position:'absolute',left:0,right:0,display:'flex',alignItems:'center',gap:8};
  return <div>
    <H3 m={mobile} divider>{times===1?'One Mount Everest':times+' Mount Everests'} of climbing</H3>
    <P size={mobile?16:undefined}>{feet} feet of elevation gained in training. Mount Everest stands {EVEREST_FT.toLocaleString('en-US')} feet tall, so that is like climbing it from sea level {times===1?'once':times+' times'}.</P>
    <div role="img" aria-label={feet+' feet of elevation gain, about '+times+' times the '+EVEREST_FT.toLocaleString('en-US')+' foot height of Mount Everest'} style={{position:'relative',height:top+total+2,marginTop:8,maxWidth:mobile?'100%':520}}>
      <svg aria-hidden="true" width={w} height={total} viewBox={'0 0 200 '+(count*120)} style={{position:'absolute',left:0,top:top,display:'block'}}>
        <defs><clipPath id="pco-everest-climbed"><rect x="0" y={(count-ratio)*120} width="200" height={ratio*120} /></clipPath></defs>
        {Array.from({length:count},(_,i)=><path key={i} d={PEAK} transform={'translate(0 '+(i*120)+')'} fill="var(--pco-line)" />)}
        <g clipPath="url(#pco-everest-climbed)">{Array.from({length:count},(_,i)=><path key={i} d={PEAK} transform={'translate(0 '+(i*120)+')'} fill="var(--pco-navy)" />)}</g>
        {Array.from({length:count},(_,i)=><path key={i} d={SNOW} transform={'translate(0 '+(i*120)+')'} fill="#fff" />)}
      </svg>
      {Array.from({length:count},(_,i)=>i+1).filter(k=>Math.abs(ratio-k)*h>=24).map(k=><div key={k} aria-hidden="true" style={{...row,top:yOf(k)-10,height:20,paddingLeft:w/2+10}}>
        <span style={{flex:'0 0 '+(w/2+2)+'px',borderTop:'1px dashed var(--pco-gray)',opacity:.6}} />
        <span style={{...figNote,whiteSpace:'nowrap'}}>{k}× Everest{mobile?'':' · '+(k*EVEREST_FT).toLocaleString('en-US')+' ft'}</span>
      </div>)}
      <div aria-hidden="true" style={{...row,top:yOf(ratio)-12,height:24}}>
        <span style={{flex:'0 0 '+(w+12)+'px',borderTop:'3px solid var(--pco-ink)',borderRadius:2}} />
        <span style={{whiteSpace:'nowrap',fontFamily:'var(--font-display)',fontWeight:700,fontSize:18,lineHeight:1,color:'var(--pco-ink)'}}>{feet} ft</span>
      </div>
      <div aria-hidden="true" style={{position:'absolute',left:0,top:top+total,width:w+12,borderTop:'2px solid var(--pco-gray)'}} />
    </div>
    <p style={{...figNote,marginTop:10}}>Sea level</p>
  </div>;
}
function Stats({mobile, stats, raceStart, strava, instagram}){
  const items=[['miles',stats.miles,'miles run'],['steps',stats.steps,'steps taken'],['elevation',stats.elevation,'feet of elevation'],['runs',stats.runs,'training runs']];
  const follow=[strava&&['Strava',strava],instagram&&['Instagram',instagram]].filter(Boolean);
  return <section id="stats" style={{background:'var(--pco-paper-2)'}}><div style={wrap(mobile)}>
  <H2 m={mobile}>Training stats</H2>
  <P>Logged since January 1st, 2026.</P>
  <div style={{display:'grid',gridTemplateColumns:mobile?'1fr 1fr':'repeat(4,1fr)',gap:mobile?'28px 16px':'36px 24px',marginTop:28,alignItems:'end'}}>
    {items.map(([k,v,cap])=><BigNumber key={k} size={mobile?'sm':'md'} color={k==='miles'?'navy':'ink'} value={v} caption={cap} />)}
  </div>
  <MilesAcross mobile={mobile} miles={stats.miles} />
  <EverestStack mobile={mobile} feet={stats.elevation} />
  {follow.length>0 && <p style={{marginTop:36,fontSize:18,lineHeight:1.55}}>Follow along — training updates live on {follow.map(([l,h],i)=><React.Fragment key={l}>{i>0?' and ':''}<a href={h} target="_blank" rel="noopener" style={{color:'var(--pco-navy)',fontWeight:600}}>{l}</a></React.Fragment>)}.</p>}
  {raceStart && <Countdown mobile={mobile} target={raceStart} />}
</div></section>; }
function Why({mobile, givingUrl, onDonate}){ return <section id="why" style={{background:'var(--pco-paper-2)'}}><div style={wrap(mobile)}>
  <H2 m={mobile}>The why</H2>
  <div style={{marginBottom:24}}><Photo src="assets/photos/IMG_1763.png" label="My Uncle Dave in his U.S. Coast Guard dress whites, standing in front of a cutter" decoding="async" style={{aspectRatio:'1/1',maxWidth:mobile?'100%':440}} /></div>
  <P>My Uncle Dave is one of the greatest men I know. He's the guy who shows up constantly for his family, for his friends, and anyone who needs a hand. Spending over 30 years with the United States Coast Guard, there's one word to describe him, and that's selfless.</P>
  <P>Right now he's in the fight of his life against bladder cancer. I had the privilege to stand by his side during his first treatment, and what I saw was a man who faces a grueling challenge daily, yet with nothing but a smile on his face.</P>
  <P>It angers me that I can't do anything about his suffering. I can't take any treatments for my Uncle Dave. That's why I'm focusing on what I can do for him, which is putting in miles as a mobile billboard — raising money and increasing awareness to make sure people fighting battles they never signed up for get some backup. Every mile up until, and including the 100 I'll run on January 15th, is with my Uncle Dave in mind.</P>
  <div style={{marginTop:28}}><Photo src="assets/photos/mom-and-dave.jpeg" label="My mom and my Uncle Dave" loading="lazy" decoding="async" style={{aspectRatio:'4/5',maxWidth:mobile?'100%':440}} />
  <p style={{fontSize:14,lineHeight:1.5,color:'var(--color-text-muted)',marginTop:8}}>My beautiful mom and my Uncle Dave at his first chemotherapy treatment this past August.</p></div>
  <div style={{display:'flex',flexDirection:mobile?'column':'row',flexWrap:'wrap',gap:12,marginTop:28}}>
    <Button variant="donate" fullWidth={mobile} href="#charity">Donate in honor of Uncle Dave</Button>
    <Button variant="outline" fullWidth={mobile} onClick={()=>onDonate('pledge')}>Join the pledge</Button>
  </div>
</div></section>; }
const VENMO_USER='BlakeAnderson3';
const VENMO_NOTE="Please specify where you'd like your money to go - bladder cancer research or the Wounded Warrior Project.";
function openVenmo(amt){
  const q='txn=pay&amount='+(amt||'0')+'&note='+encodeURIComponent(VENMO_NOTE);
  const web='https://venmo.com/'+VENMO_USER+'?'+q;
  if(!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){ window.open(web,'_blank','noopener'); return; }
  // venmo.com's redirect into the app re-encodes spaces as "+", which the app shows literally; the app's own scheme decodes %20 correctly.
  const fallback=setTimeout(()=>{ if(!document.hidden) window.location.href=web; },1500);
  window.addEventListener('pagehide',()=>clearTimeout(fallback),{once:true});
  window.location.href='venmo://paycharge?'+q+'&recipients='+VENMO_USER;
}
function VenmoModal({mobile, onClose}){
  const presets=['5','10','25','100'];
  const [sel,setSel]=React.useState('25'); const [custom,setCustom]=React.useState(''); const [done,setDone]=React.useState(false); const [err,setErr]=React.useState('');
  const amt = sel==='other' ? custom : sel;
  return <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,.55)',display:'flex',alignItems:'center',justifyContent:'center',padding:16,zIndex:50}}>
    <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:6,padding:32,width:'100%',maxWidth:440,maxHeight:'100%',overflowY:'auto',boxShadow:'0 2px 6px rgba(0,0,0,.08)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}><h3 style={{fontSize:24,fontWeight:600}}>Venmo</h3><button onClick={onClose} aria-label="Close" style={{border:0,background:'none',font:'400 24px/1 var(--font-body)',color:'var(--pco-navy)',cursor:'pointer'}}>×</button></div>
      {done ? <p style={{marginTop:16,fontSize:18,lineHeight:1.55}}>Thank you. That's ${amt} toward the goal. I'll carry it for 100 miles.</p> : <>
        <p style={{marginTop:8,fontSize:16,lineHeight:1.55,color:'var(--color-text-muted)'}}>Send to @BlakeAnderson3. Please specify where you want your money to go - bladder cancer research or the Wounded Warrior Project. I will follow up with where the money went.</p>
        <div style={{display:'grid',gridTemplateColumns:mobile?'repeat(3,1fr)':'repeat(5,1fr)',gap:8,marginTop:20}}>{[...presets,'other'].map(v=><Button key={v} size="sm" variant={sel===v?'secondary':'outline'} onClick={()=>{setSel(v);setErr('');}} style={{minWidth:0,paddingLeft:0,paddingRight:0,fontFamily:'var(--font-display)',fontSize:20}}>{v==='other'?'Other':'$'+v}</Button>)}</div>
        {sel==='other' && <Input label="Your amount" prefix="$" inputMode="numeric" value={custom} onChange={e=>{setCustom(e.target.value.replace(/[^0-9]/g,''));setErr('');}} style={{marginTop:16}} />}
        <p style={{marginTop:14,fontSize:16,lineHeight:1.5,fontWeight:600,color:'var(--pco-navy)'}}>Specify where you'd like to support in the payment description.</p>
        {err && <p style={{marginTop:12,fontSize:14,lineHeight:1.5,color:'#B42318'}}>{err}</p>}
        <Button variant="donate" fullWidth style={{marginTop:20}} onClick={()=>{ if(!(parseInt(amt,10)>0)) return setErr('Please enter an amount.'); openVenmo(amt); setDone(true); }}>Open Venmo</Button>
      </>}
    </div>
  </div>;
}
const PLEDGE_PRESETS=[['0.10','10¢'],['0.25','25¢'],['1','$1'],['2','$2'],['5','$5'],['other','Other']];
const money = n => n>0&&n<1 ? Math.round(n*100)+'¢' : '$'+n.toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:2});
function pledgeConfig(){
  const p=(window.PCO_DATA||{}).pledge||{}; const e=p.entries||{}; const isEntry=v=>/^entry\.\d+$/.test(v||'');
  return { ok: !!p.formId && !/[\[\]]/.test(p.formId) && isEntry(e.name) && isEntry(e.email) && isEntry(e.amount), formId:p.formId, entries:e, phoneEnabled:isEntry(e.phone), amountChoices:Array.isArray(p.amountChoices)?p.amountChoices:[] };
}
// Posts to a Google Form via a real form submission into a hidden frame (exactly what Google's own page sends; the response is
// cross-origin so it can't be read). Add ?pledgedebug=1 to the site URL to submit into a visible tab and see Google's response page.
function postGoogleForm(formId, fields){
  const debug=/pledgedebug/.test(location.search+location.hash);
  const all={...fields,fvv:'1',pageHistory:'0',fbzx:'-'+Math.floor(Math.random()*1e18)};
  return new Promise(resolve=>{
    const target=debug?'_blank':'pco-form-sink-'+Date.now();
    const form=document.createElement('form'); form.method='POST'; form.action='https://docs.google.com/forms/d/e/'+formId+'/formResponse'; form.target=target; form.acceptCharset='UTF-8'; form.style.display='none';
    Object.entries(all).forEach(([k,v])=>{ const i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=v; form.appendChild(i); });
    let frame=null, finished=false;
    const done=()=>{ if(finished) return; finished=true; form.remove(); if(frame) setTimeout(()=>frame.remove(),1500); resolve(); };
    if(!debug){ frame=document.createElement('iframe'); frame.name=target; frame.style.display='none'; document.body.appendChild(frame); }
    document.body.appendChild(form); form.submit();
    // Listen only after submit: the frame's initial about:blank load fires synchronously on insertion and must not count.
    if(frame) frame.addEventListener('load',done);
    setTimeout(done, debug?0:4000);
  });
}
function submitPledge({name,email,phone,amount}){
  const c=pledgeConfig(); if(!c.ok) return Promise.reject(new Error('pledge form not configured'));
  const fields={[c.entries.name]:name,[c.entries.email]:email};
  if(c.phoneEnabled&&phone) fields[c.entries.phone]=phone;
  // Multiple-choice questions only accept an option's exact text; anything else has to go through the "Other" option.
  const amt='$'+Number(amount).toFixed(2);
  if(c.amountChoices.length && !c.amountChoices.includes(amt)){ fields[c.entries.amount]='__other_option__'; fields[c.entries.amount+'.other_option_response']=amt; }
  else fields[c.entries.amount]=amt;
  return postGoogleForm(c.formId, fields);
}
function PledgeModal({mobile, onClose}){
  const cfg=pledgeConfig(); const contact=(window.PCO_DATA||{}).email||'';
  const [amt,setAmt]=React.useState('1'); const [custom,setCustom]=React.useState(''); const [name,setName]=React.useState(''); const [email,setEmail]=React.useState(''); const [phone,setPhone]=React.useState('');
  const [status,setStatus]=React.useState('idle'); const [err,setErr]=React.useState('');
  const perMile=amt==='other' ? parseFloat(custom) : parseFloat(amt); const shown=perMile>0?perMile:0; const total=money(shown*100);
  const submit=async()=>{
    if(status==='sending') return; setErr('');
    if(!(perMile>0)) return setErr('Please enter an amount per mile.');
    if(!name.trim()) return setErr('Please add your name so I know who to thank.');
    if(!email.trim() && !(cfg.phoneEnabled && phone.trim())) return setErr(cfg.phoneEnabled ? 'Please add an email or phone number so I can follow up after the run.' : 'Please add your email so I can follow up after the run.');
    if(email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("That email doesn't look right.");
    if(!cfg.ok) return setErr("The pledge form isn't connected yet — email "+contact+" and I'll add you by hand.");
    setStatus('sending');
    try{ await submitPledge({name:name.trim(),email:email.trim(),phone:phone.trim(),amount:perMile.toFixed(2)}); setStatus('done'); }
    catch(e){ setStatus('idle'); setErr("Something went wrong — email "+contact+" and I'll add you by hand."); }
  };
  const muted={marginTop:8,fontSize:16,lineHeight:1.55,color:'var(--color-text-muted)'};
  return <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,.55)',display:'flex',alignItems:'center',justifyContent:'center',padding:16,zIndex:50}}>
    <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:6,padding:32,width:'100%',maxWidth:440,maxHeight:'100%',overflowY:'auto',boxShadow:'0 2px 6px rgba(0,0,0,.08)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}><h3 style={{fontSize:24,fontWeight:600}}>Join the pledge</h3><button onClick={onClose} aria-label="Close" style={{border:0,background:'none',font:'400 24px/1 var(--font-body)',color:'var(--pco-navy)',cursor:'pointer'}}>×</button></div>
      {status==='done' ? <p style={{marginTop:16,fontSize:18,lineHeight:1.55}}>You're in. {money(shown)} per mile — up to {total} if I finish all 100. I'll follow up after January 15. Thank you.</p> : <>
        <p style={muted}>Pick an amount per mile I finish inside my 24-hour goal. You only pay for the miles I actually run.</p>
        <div style={{display:'grid',gridTemplateColumns:mobile?'repeat(3,1fr)':'repeat(6,1fr)',gap:8,marginTop:20}}>{PLEDGE_PRESETS.map(([v,l])=><Button key={v} size="sm" variant={amt===v?'secondary':'outline'} onClick={()=>setAmt(v)} style={{minWidth:0,paddingLeft:0,paddingRight:0,fontFamily:'var(--font-display)',fontSize:20}}>{l}</Button>)}</div>
        {amt==='other' && <Input label="Your amount per mile" prefix="$" inputMode="decimal" value={custom} onChange={e=>setCustom(e.target.value.replace(/[^0-9.]/g,'').replace(/(\..*)\./g,'$1'))} style={{marginTop:12}} />}
        <p style={{...muted,marginTop:12}}>If I finish all 100 miles, that's <strong style={{color:'var(--pco-navy)'}}>{total}</strong>.</p>
        <Input label="Name" value={name} onChange={e=>setName(e.target.value)} style={{marginTop:16}} />
        <Input label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} style={{marginTop:12}} />
        {cfg.phoneEnabled && <Input label="Phone" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} style={{marginTop:12}} />}
        {err && <p style={{marginTop:12,fontSize:14,lineHeight:1.5,color:'#B42318'}}>{err}</p>}
        <Button variant="donate" fullWidth style={{marginTop:20}} onClick={submit}>{status==='sending'?'Sending…':'Join the pledge'}</Button>
      </>}
    </div>
  </div>;
}
function StickyDonate(){ return <div style={{position:'fixed',left:0,right:0,bottom:0,background:'#fff',borderTop:'1px solid var(--color-border)',padding:12,zIndex:10}}><Button variant="donate" fullWidth href="#give">Ways to give</Button></div>; }
Object.assign(window,{Cause,Give,Stats,Why,VenmoModal,PledgeModal,StickyDonate});
