const key = 'sisumart:spin:v1'
let fallback=[]
let temporary=false
const canonical={pass:'PASS',data:'DATA_1_5GB',reload20:'RELOAD_20','PASS':'PASS','DATA_1_5GB':'DATA_1_5GB','RELOAD_20':'RELOAD_20'}
export function readHistory(){
 if(!temporary)try{
  const raw=localStorage.getItem(key),rows=raw?JSON.parse(raw):[]
  const valid=Array.isArray(rows)&&rows.every(r=>/^\d{4}-\d\d-\d\d$/.test(r?.date)&&Number.isFinite(Date.parse(r.date))&&canonical[r.result])
  fallback=valid?rows.map(r=>({...r,result:canonical[r.result]})):[]
 }catch(e){if(e instanceof SyntaxError)fallback=[];else temporary=true}
 return {rows:fallback,temporary}
}
export function saveHistory(rows){
 fallback=rows
 try{if(!temporary)localStorage.setItem(key,JSON.stringify(rows))}catch{temporary=true}
 return {rows,temporary}
}

