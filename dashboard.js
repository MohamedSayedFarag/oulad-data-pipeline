const el=id=>document.getElementById(id), mod=el('module'),term=el('term')
const names=['Overview','Student demographics','Academic performance','Learning engagement','Registration & retention']
const colors=['#336bc4','#15a38b','#f1ae48','#da6874','#825cc8']
const fmt=v=>typeof v==='number'?v.toLocaleString('en-US',{maximumFractionDigits:1}):v
const pct=(a,n)=>n?(100*a/n).toFixed(1)+'%':'—'
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0)
let data,page=0
function panel(title,html){return '<article><h2>'+title+'</h2>'+html+'</article>'}
function bars(title,o,limit=0,unit=''){
 const max=limit||Math.max(1,...Object.values(o))
 return panel(title,Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,v])=>
 '<div class="row"><span>'+k+'</span><div class="track"><i style="width:'+100*v/max+'%"></i></div><b>'+fmt(v)+unit+'</b></div>').join(''))
}
function ring(title,o,label='Total'){
 let n=sum(o),start=0,legend='',gradient=[]
 if(!n)return panel(title,'No observations')
 Object.entries(o).forEach(([k,v],i)=>{
 let end=start+100*v/n
 gradient.push(colors[i]+' '+start+'% '+end+'%')
 start=end
 legend+='<div class="legend"><span><i class="dot" style="background:'+colors[i]+'"></i>'+k+'</span><b>'+fmt(v)+' · '+pct(v,n)+'</b></div>'
 })
 return panel(title,'<div class="ringbox"><div class="ring" style="background:conic-gradient('+gradient.join(',')+')"><div class="center">'+fmt(n)+'<p>'+label+'</p></div></div><div>'+legend+'</div></div>')
}
function trend(title,series){
 const keys=Object.keys(Object.assign({},...Object.values(series))).map(Number)
 const low=Math.min(...keys),high=Math.max(...keys),max=Math.max(1,...Object.values(series).flatMap(Object.values))
 let html='<svg viewBox="0 0 480 216" role="img" aria-label="'+title+'">'
 for(let i=0;i<=4;i++){
 let y=181-40*i
 html+='<path d="M70 '+y+'H466" stroke="#dae1ed"/><text x="62" y="'+(y+4)+'" text-anchor="end">'+fmt(Math.round(max*i/4))+'</text>'
 }
 let legend=''
 Object.entries(series).forEach(([name,o],j)=>{
 let pts=[],dots=''
 for(let i=low;i<=high;i++){
 const x=70+396*(i-low)/Math.max(1,high-low),y=181-160*(o[i]||0)/max
 pts.push(x+','+y)
 dots+='<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+colors[j]+'"><title>'+name+' · '+i+' · '+fmt(o[i]||0)+'</title></circle>'
 if(!j&&i%Math.ceil((high-low+1)/9)===0)html+='<text text-anchor="middle" x="'+x+'" y="204">'+i+'</text>'
 }
 html+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="2.5" points="'+pts.join(' ')+'"/>'+dots
 legend+='<span><i class="dot" style="background:'+colors[j]+'"></i>'+name+'</span>'
 })
 return panel(title,html+'</svg><div class="legend">'+legend+'</div>')
}
function render(){
 const rows=data.filter(r=>(!mod.value||r.m===mod.value)&&(!term.value||r.p===term.value))
 const merge=(field,col)=>{let o={};for(let r of rows)for(let [k,v] of Object.entries(r[field]))o[k]=(o[k]||0)+(col===undefined?v:v[col]);return o}
 function by(field,fn){let o={};for(let r of rows)o[r[field]]=(o[r[field]]||0)+fn(r);return o}
 const result=merge('result'),n=sum(result),passed=(result.Pass||0)+(result.Distinction||0),withdrawn=result.Withdrawn||0
 const active=rows.reduce((s,r)=>s+r.active,0),clicks=sum(merge('clicks')),timing=merge('timing')
 const scores=merge('scores',0),counts=merge('scores',1),avg=sum(scores)/sum(counts)
 for(let k in scores)scores[k]/=counts[k]
 const modules=by('m',r=>sum(r.result)),gender=merge('gender'),access=merge('access'),age=merge('age')
 const outcome=()=>ring('Final results',result,'Enrollments')
 const sex=()=>ring('Gender distribution',{Female:gender.F||0,Male:gender.M||0},'Enrollments')
 const moduleChart=()=>bars('Enrollments by module',modules)
 const passBy=by('p',r=>(r.result.Pass||0)+(r.result.Distinction||0)),totalBy=by('p',r=>sum(r.result))
 for(let p in passBy)passBy[p]=100*passBy[p]/totalBy[p]
 const layouts=[
 ()=>[{'Enrollments':n,'Modules':Object.keys(modules).length,'Pass rate':pct(passed,n),'Completion rate':pct(n-withdrawn,n)},outcome(),moduleChart(),sex(),bars('Enrollments by region',merge('region'))],
 ()=>[{'Enrollments':n,'Active enrollments':active,'Pass rate':pct(passed,n),'Regions':Object.keys(merge('region')).length},sex(),ring('Age bands',{'0–35':age['0-35']||0,'35–55':age['35-55']||0,'55+':age['55<=']||0},'Enrollments'),bars('Highest education',merge('education')),bars('Region',merge('region')),bars('Reported disability',{Yes:access.Y||0,No:access.N||0})],
 ()=>[{'Pass rate':pct(passed,n),'Failure rate':pct(result.Fail||0,n),'Average score':fmt(avg)+' / 100','On time':pct(timing['On time']||0,sum(timing))},ring('Submission timing',timing,'Submissions'),bars('Mean score by assessment type',scores,100),bars('Pass rate by presentation',passBy,100,'%'),outcome()],
 ()=>[{'Resources':rows.reduce((s,r)=>s+r.resources,0),'Total clicks':clicks,'Active share':pct(active,n),'Clicks per enrollment':clicks/n},trend('Clicks by week',{Clicks:merge('weeks')}),ring('Learning activity',{Active:active,Inactive:n-active},'Enrollments'),bars('Clicks by module',by('m',r=>sum(r.clicks))),bars('Clicks by resource type',merge('clicks'))],
 ()=>[{'Enrollments':n,'Successful':passed,'Withdrawals':withdrawn,'Withdrawal rate':pct(withdrawn,n)},outcome(),trend('Events by four-week interval',{Registrations:merge('joined'),Withdrawals:merge('left')}),bars('Successful enrollments by module',by('m',r=>(r.result.Pass||0)+(r.result.Distinction||0))),moduleChart()]
 ]
 let [stats,...panels]=layouts[page]()
 el('cards').innerHTML=Object.entries(stats).map(([k,v])=>'<section><p>'+k+'</p><strong>'+fmt(v)+'</strong></section>').join('')
 el('panels').innerHTML=panels.join('')
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===page))
}
function options(input,list,label){
 const old=input.value
 input.innerHTML='<option value="">All '+label+'</option>'+[...new Set(list)].sort().map(x=>'<option>'+x+'</option>').join('')
 input.value=list.includes(old)?old:''
}
function update(){
 options(term,data.filter(r=>!mod.value||r.m===mod.value).map(r=>r.p),'presentations')
 render()
}
fetch('summary.json').then(r=>r.json()).then(rows=>{
 data=rows
 options(mod,data.map(r=>r.m),'modules')
 names.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{page=i;render()};document.querySelector('nav').append(b)})
 mod.onchange=update;term.onchange=render;el('reset').onclick=()=>{mod.value=term.value='';update()}
 update()
}).catch(e=>{el('cards').textContent='Could not load the report. Please refresh the page.';console.error(e)})
