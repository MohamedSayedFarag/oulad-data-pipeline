// Run with Node.js 22+ and the directory containing the seven OULAD CSVs.
import fs from 'node:fs'
import {createInterface} from 'node:readline'
import path from 'node:path'
const dir=process.argv[2]||'data'
async function rows(file,fn){
 let first=true
 for await (let line of createInterface({input:fs.createReadStream(path.join(dir,file+'.csv')),crlfDelay:Infinity})){
  if(first){first=false;continue}
  if(line)fn(line.replaceAll('"','').split(','))
 }
}
const groups={},sites={},tests={},seen=new Set,all=new Set
function group(m,p){
 const k=m+' '+p
 return groups[k]??={m,p,result:{},age:{},gender:{},region:{},education:{},access:{},clicks:{},timing:{},scores:{},weeks:{},joined:{},left:{},active:0,resources:0}
}
function add(o,k,n=1){o[k]=(o[k]||0)+n}
await rows('courses',([m,p])=>group(m,p))
await rows('studentInfo',([m,p,id,gender,region,education,,age,,,access,result])=>{
 const g=group(m,p)
 all.add([m,p,id].join('/'))
 for(let [field,val] of Object.entries({gender,region,education,age,access,result}))add(g[field],val)
})
await rows('studentRegistration',([m,p,id,start,end])=>{
 let g=group(m,p)
 if(start!=='?')add(g.joined,Math.floor(+start/28))
 if(end!=='?')add(g.left,Math.floor(+end/28))
})
await rows('assessments',([m,p,id,type,date])=>tests[id]={g:group(m,p),type,date})
await rows('studentAssessment',([a,id,submitted,banked,score])=>{
 const {g,type,date}=tests[a]
 if(score!=='?'){let s=g.scores[type]??=[0,0];s[0]+=+score;s[1]++}
 if(date!=='?'&&banked==='0')add(g.timing,+submitted<=+date?'On time':'Late')
})
await rows('vle',([id,m,p,type])=>{sites[id]=type;group(m,p).resources++})
let n=0
await rows('studentVle',([m,p,id,site,day,count])=>{
 let g=groups[m+' '+p],k=m+'/'+p+'/'+id
 if(!g||!sites[site])throw Error('Missing activity mapping')
 if(!seen.has(k)&&all.has(k)&&+count>0){seen.add(k);g.active++}
 add(g.clicks,sites[site],+count);add(g.weeks,Math.floor(+day/7),+count);n++
})
console.log(Object.keys(groups).length,all.size,seen.size,n)
if(!n||JSON.stringify(groups).includes('null'))throw Error('Invalid totals')
fs.writeFileSync('summary.json',JSON.stringify(Object.values(groups)))
