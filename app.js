'use strict';
const $=id=>document.getElementById(id)
const picker=[...document.querySelectorAll('.picker a')]
let current, last, demo=false, transfer,active,version=0
const rounds=(n,d=3)=>n===0?'0':Math.abs(n)<.001?Number(n.toPrecision(3)).toString():Number(n.toFixed(d)).toString()
const choices=(name,i)=>name==='CHA₂DS₂-VA'&&i===2?['Under 65','65–74','75 or older']:name==='Duke treadmill score'&&i===2?['None','Nonlimiting','Exercise-limiting']:null
function field([label,min,max,example],i){
 const k='v'+i,opt=choices(current.name,i)
 const unit=label.match(/ \(([^()]+)\)$/)?.[1]||''
 const title=opt?(current.name==='CHA₂DS₂-VA'?'Age (years)':'Angina during exercise'):label.replace(/ \([^()]+\)$/,'')
 if(unit==='yes/no')return '<div class="field" role="group" aria-labelledby="label'+i+'"><span id="label'+i+'">'+title+'</span><div class="switch">'+['No','Yes'].map((x,j)=>'<label><input type="radio" name="'+k+'" value="'+j+'">'+x+'</label>').join('')+'</div></div>'
 if(opt)return '<label class="field">'+title+'<span class="control"><select id="'+k+'"><option value="">Choose</option>'+opt.map((x,j)=>'<option value="'+j+'">'+x+'</option>').join('')+'</select></span></label>'
 const integer=unit==='integer'
 return '<label class="field">'+title+'<span class="control"><input id="'+k+'" type="text" autocomplete="off" inputmode="'+(integer?'numeric':min<0?'text':'decimal')+'" placeholder="'+(integer||unit==='fraction'?min+'–'+max:'Enter value')+'" maxlength="18"><span class="unit">'+(integer?'':unit)+'</span></span></label>'
}
function raw(i){return $('v'+i)?.value??document.querySelector('[name=v'+i+']:checked')?.value??''}
function set(i,v){if($('v'+i))$('v'+i).value=v;else document.querySelectorAll('[name=v'+i+']').forEach(e=>e.checked=String(v)===e.value)}
function cross(name,[a,b,c]){
 return ''
}
function calculate(){
 document.getElementById('manualCopy')?.remove();version++;$('fields').inert=demo;if($('quick'))$('quick').inert=demo;$('breakdown').replaceChildren();$('mode').hidden=!demo;$('clear').textContent=demo?'Start blank':'Clear';last=null;transfer=null;$('copy').disabled=true;$('copy').textContent='Copy result';$('pair').hidden=true;$('value').textContent='';$('summary').textContent=''
 const nums=[];let error='',missing=0
 current.fields.forEach(([label,min,max],i)=>{
  const rawValue=raw(i).trim().replace('−','-'),x=Number(rawValue)
  const invalid=rawValue!==''&&(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(rawValue)||!Number.isFinite(x)||x<min||x>max||(label.endsWith('(integer)')&&(!Number.isInteger(x)||!/^[0-9]+(?:[.]0+)?$/.test(rawValue))))
  $('v'+i)?.setAttribute('aria-invalid',String(invalid))
  if(invalid&&!error)error=label.replace(' (integer)','')+' requires '+(label.endsWith('(integer)')?'a whole number':'a value')+' from '+min+' to '+max+'.'
  if(rawValue==='')missing++
  nums.push(x)
 })
 if(!missing&&!error)error=cross(current.name,nums)||crosscheck(nums)
 $('status').textContent=error?'Check measurements':demo?'Example result':missing?'Measurements':'Result'
 if(error||missing){$('summary').textContent=error||('Complete '+missing+' more '+(missing===1?'field':'fields')+' to calculate.');return}
 const result=functions[active](...nums)
 if(!Number.isFinite(result)){$('summary').textContent='Check the values and units.';return}
 if(active>=5)details(nums,result);else explain(nums,result);last=rounds(result)+' '+current.unit
 $('value').textContent=rounds(result);$('summary').textContent=' '+current.unit
 $('copy').disabled=false
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('value').animate([{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180})
 const pair=(id,values,text)=>{transfer={id,values,demo};$('pair').hidden=false;$('pair').textContent=text+' →'}
 if(active===4&&result>=1&&result<=4)pair(0,[null,rounds(result,9)],'Use for liver volumetry');if(current.name==='Standardized future liver remnant'&&result<=100)pair(1,[rounds(result,9)],'Use as baseline for growth')
}
function show(idx,carry){
 active=idx;current=models[idx];demo=carry?.demo??false;const m=current
 picker.forEach((e,i)=>i===idx?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'))
 document.title=m.name+' · '+specialty
 $('title').textContent=m.name;$('purpose').textContent=m.purpose;$('hint').textContent=m.limit
 $('fields').innerHTML=m.fields.map(field).join('')
 $('equation').textContent=m.formula
 $('paper').href=m.url;$('paper').textContent=(m.title.length>145?(m.title.slice(0,140).split(' ').slice(0,-1).join(' ')+'…'):m.title)+' ↗';$('paper').title=m.title;$('ref').textContent=m.cite;$('loc').textContent=m.locator
 if(carry?.demo)m.fields.forEach((f,i)=>set(i,f[3]));if(carry)carry.values.forEach((v,i)=>{if(v!==null)set(i,v)})
 calculate()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('work').animate([{opacity:.98,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:240})
}
function route(){
 const id=Number(document.body.dataset.toolIndex)
 const carry=transfer?.id===id&&transfer?.selected?transfer:null;show(id,carry)
}
$('pair').onclick=()=>{if(transfer){transfer.selected=true;location.hash=models[transfer.id].slug}}
$('example').onclick=()=>{current.fields.forEach((f,i)=>set(i,f[3]));demo=true;calculate()}
$('clear').onclick=()=>{show(active);$('fields').querySelector('input,select')?.focus({preventScroll:true})}
$('fields').oninput=()=>{calculate()}
$('copy').onclick=async()=>{
 if(last===null)return
 const v=version,text=(demo?'Example · ':'')+current.name+' — '+last+'\n'+current.fields.map(([l],i)=>l+' '+(l.includes('yes/no')?(raw(i)==='1'?'Yes':'No'):$('v'+i)?.selectedOptions?.[0]?.textContent??raw(i))).join(' · ')+($('checks').textContent?'\n'+$('checks').textContent:'')+(document.querySelector('#breakdown .contextResult')?'\n'+Array.from(document.querySelectorAll('#breakdown .contextResult .fact'),row=>[...row.children].map(el=>el.textContent).join(' ')).join(' · '):'')+'\n'+current.url
 try{await navigator.clipboard.writeText(text);if(v===version)$('copy').textContent='Copied'}catch{if(v===version){const note=$('manualCopy')||document.createElement('textarea')
 note.id='manualCopy';note.readOnly=true;note.setAttribute('aria-label','Complete calculation for manual copy')
 note.value=text;note.style.cssText='display:block;width:100%;min-width:0;box-sizing:border-box;font:16px/1.5 system-ui;height:10rem;color:#132331;background:white;border:1px solid currentColor;border-radius:8px;padding:12px'
 $('copy').after(note);note.focus();note.select();$('copy').textContent='Copy selected text manually'}}
}
addEventListener('hashchange',()=>{route();$('title').focus({preventScroll:true});if(innerWidth<761)$('work').scrollIntoView({block:'start'})})
addEventListener('pageshow',e=>{if(e.persisted)show(active)})
route()

function explain([a,b,c,d,e,f,g,h],r){
 const box=$('breakdown'),fmt=x=>rounds(x,3)
 const facts=(...pairs)=>pairs.map(([l,v])=>'<div class="fact"><span>'+l+'</span><b>'+v+'</b></div>').join('')
 const segments=(arr,lab)=>'<div class="meter" aria-label="'+lab+'">'+arr.map(x=>'<i style="flex:'+x+'"></i>').join('')+'</div>'
 const split=(values,labels)=>segments(values,'Relative contributions')+facts(...values.map((v,i)=>[labels[i],fmt(v)]))
 const rule=(x,y,xlab,ylab,unit='mm')=>{
  const w=240/Math.max(x,y,1)
  return '<div class="rule">'+[[x,xlab],[y,ylab]].map(([z,l])=>'<div><div>'+l+' <b>'+fmt(z)+' '+unit+'</b></div><svg viewBox="0 0 252 15" aria-hidden="true"><path d="M4 8H248" stroke="currentColor" opacity=".15"/><path d="M4 2V14M4 8H'+(4+z*w)+'m0 -6v12" stroke="currentColor" stroke-width="2.5"/></svg></div>').join('')+'</div>'
 }
 const ring=(n,label)=>{
   const size=226.195
   return '<div class="dial"><svg viewBox="0 0 86 86" aria-hidden="true"><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" opacity=".12" stroke-width="8"/><circle cx="43" cy="43" r="36" fill="none" stroke="currentColor" transform="rotate(-90 43 43)" stroke-dasharray="'+size+'" stroke-dashoffset="'+(size*(1-n/100))+'" stroke-width="8" class="dialline"/></svg><div><b>'+fmt(n)+'%</b><br>'+label+'</div></div>'
 }
 const marks=n=>'<div class="marks">'+Array.from({length:n},(_,i)=>'<span class="'+(i<r?'on':'')+'">'+(i+1)+'</span>').join('')+'</div>'
 let body=''
 switch(current.name){
 case 'Standardized future liver remnant':body=facts(['Estimated total liver volume',fmt(1267*b-794)+' mL'],['Measured remnant',fmt(a)+' mL'])
  const original=100*a/(1267.28*b-794.41)
  body+='<div class="contextResult">'+facts(['Original regression',fmt(original)+'%'],['Rounded − original',fmt(Number((r-original).toFixed(6)))+' pp'])+'</div>'
  break
 case 'Remnant growth after embolization':body=rule(a,b,'Baseline','First follow-up','%')+facts(['Total change',fmt(b-a)+' percentage points']);break
 case 'Body surface area':body=facts(['Height',fmt(a)+' cm'],['Weight',fmt(b)+' kg']);break;case 'Lung shunt fraction':body=ring(r,'Lung fraction')+facts(['Total processed counts',fmt(a+b)]);break
 case 'Relative adrenal CT washout':body=facts(['Attenuation change from peak',fmt(b-a)+' HU']);break
 }
 box.innerHTML=body
}

$('motion').onclick=()=>{const stopped=document.body.classList.toggle('paused');$('motion').textContent=stopped?'Resume motion':'Pause motion';$('motion').setAttribute('aria-pressed',String(stopped))}
function reflectInputs(){
 const invalid=Array.from(document.querySelectorAll('#fields [aria-invalid="true"]'))
 document.querySelectorAll('.inlineIssue').forEach(e=>e.remove())
 for(const node of invalid){
  const issue=document.createElement('span')
  issue.className='inlineIssue'
  issue.textContent=$('summary').textContent
  const row=node.closest('.field')
  if(row&&node===invalid[0])row.append(issue)
 }
}
new MutationObserver(reflectInputs).observe($('summary'),{childList:true})

function crosscheck(x){
 const [a,b,c,d,e,f]=x
 switch(current.check){
 case 'pairs': if(x.some((v,i)=>i%2===0&&(v===0)!==(x[i+1]===0)))return 'Review area and intensity together. Use two zeros for an unaffected region.';break
 case 'units':if(x.reduce((u,v)=>u+v,0)>100.00000001)return 'Total hand units cannot exceed 100.';break
 case 'hiscr':if(a+b<3)return 'Enter at least three baseline abscesses and inflammatory nodules combined.';break
 case 'mlossi':if(c%3!==0)return 'New or expanding lesions contribute three points per affected site.';break
 case 'subset':if(b>a)return 'The subset cannot exceed the observation period.';break
 case 'ratio':if(a+c>1440)return 'Sleep periods together cannot exceed 24 hours.'
 if(d===0)return 'The reference rate is zero. A ratio cannot be calculated.';break
 case 'stages':if(a+b+c+d<=0||a+b+c+d>1440)return 'The sleep total must be positive and no more than 24 hours.';break
 case 'enhancement':if(b<=a)return 'Peak attenuation must exceed the unenhanced measurement.';break
 case 'growth':if(b<=a)return 'A positive doubling time requires an increase in volume.';break
 case 'packing':if(a>b)return 'Check both volumes and units. Coil volume exceeds the segmented sac.';break
 }
 return ''
}
function details(x,r){
 const [a,b,c,d,e,f]=x
 const num=v=>Number(v.toPrecision(6)).toString()
 const names=current.fields.map(f=>f[0].split(' (')[0])
 let rows=[]
 switch(current.detail){
 case 'weighted':case 'regions':
 for(let i=0;i<x.length;i+=2){
 const weight=active===5?[.1,.2,.3,.4][i/2]:active===8?[.3,.3,.3,.1][i/2]:1
 rows.push([names[i].replace(' signs total','').replace(' area',''),num(x[i]*x[i+1]*weight)])
 }
 break
 case 'hiscr':rows=[['Baseline lesions',a+b],['Current lesions',d+e],['HiSCR',2*(d+e)<=a+b&&d<=a&&f<=c?'Met':'Not met']];break
 case 'tst':rows=[['Sleep hours',num(a/60)],['Numerator',b]];break
 case 'ratio':rows=[[names[0].replace('sleep','AHI'),num(60*b/a)+'/h'],[names[2].replace('sleep','AHI'),num(60*d/c)+'/h']];break
 case 'clock':rows=[['Time difference',Math.floor(r/60)+' h '+r%60+' min']];break
 case 'stages':rows=x.map((v,i)=>[names[i],num(100*v/r)+'%']);break
 case 'psr':rows=[['Platelets per µL',num(1000*a)],['Diameter in mm',b]];break
 default:
 switch(current.slug){
 case 'uas7':rows=[['Daily mean',num(r/7)],['Highest day',Math.max(...x)]];break
 case 'napsi':rows=[['Right hand',a+b+c+d+e],['Left hand',r-a-b-c-d-e]];break
 case 'albi':rows=[['Bilirubin component',num(.66*Math.log10(a))],['Albumin component',num(-.085*b)]];break
 case 'apri':rows=[['AST / upper limit',num(a/b)],['Platelets',c]];break
 case 'fib4':rows=[['Age × AST',num(a*b)],['Platelets × √ALT',num(c*Math.sqrt(d))]];break
 case 'tumor-burden':rows=[['Diameter²',num(a*a)],['Count²',num(b*b)]];break
 case 'doubling':rows=[['Volume ratio',num(b/a)],['Study interval',c+' d']];break
 case 'absolute-washout':rows=[['Enhancement',num(b-a)+' HU'],['Delayed decrease',num(b-c)+' HU'],['Change per +1 HU delayed',num(-100/(b-a))+' pp']];break
 case 'target-change':rows=[['Change in sum',num(b-a)+' mm'],['Follow-up sum',num(b)+' mm']];break
 case 'mslt':rows=[['Shortest latency',Math.min(...x)+' min'],['Longest latency',Math.max(...x)+' min']];break
 case 'rei':rows=[['Monitoring hours',num(a/60)],['Total events',b+c]];break
 case 'pap-usage':rows=[['Nights below 4 h',a-b],['Nights at or above 4 h',b]];break
 case 'vasi':rows=[['Total hand units',num(x.reduce((u,v)=>u+v,0))],['Fully depigmented units',f]];break
 case 'gags':rows=[['Face',r-3*f],['Chest and back',3*f]];break
 default:rows=x.map((v,i)=>[names[i],v])
 }}
 $('breakdown').replaceChildren()
 rows.forEach(([name,val])=>{const div=document.createElement('div'),label=document.createElement('span'),amount=document.createElement('b');div.className='fact';label.textContent=name;amount.textContent=val;div.append(label,amount);$('breakdown').append(div)})
}
function hasSleep(i){return i<=4||[5,6,7,13].includes(i)}
