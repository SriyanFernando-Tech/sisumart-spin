'use client'

import {useEffect,useRef,useState} from 'react'
import {MotionConfig,useReducedMotion} from 'framer-motion'
import StaticSisuMartHeader from '../../components/StaticSisuMartHeader'
import SpinWheel from '../../components/SpinWheel'
import SpinButton from '../../components/SpinButton'
import RewardCards from '../../components/RewardCards'
import FloatingParticles from '../../components/FloatingParticles'
import SpinHistory from '../../components/SpinHistory'
import WinnerModal from '../../components/WinnerModal'
import PassModal from '../../components/PassModal'
import Icon from '../../components/Icon'
import {day} from '../../lib/dateUtils'
import {readHistory,saveHistory} from '../../lib/localStorage'
import {destination,getSpinResult,PASS} from '../../lib/spinLogic'

export default function Game(){
 const [now,setNow]=useState(0)
 const [{rows,temporary},setProgress]=useState({rows:[]})
 const [angle,setAngle]=useState(0)
 const [busy,setBusy]=useState(false)
 const [modal,setModal]=useState(null)
 const pending=useRef(null)
 const reduced=useReducedMotion()
 const [testing,setTesting]=useState(false)
 const unlimited=process.env.NODE_ENV==='development' && testing
 const used=!unlimited && rows.at(-1)?.date===day(now)
 useEffect(()=>{
  function sync(){setNow(Date.now());if(!pending.current)setProgress(readHistory())}
  sync()
  const timer=setInterval(()=>setNow(Date.now()),1000)
  window.addEventListener('storage',sync);window.addEventListener('focus',sync)
  return ()=>{clearInterval(timer);window.removeEventListener('storage',sync);window.removeEventListener('focus',sync)}
 },[])
 function spin(){
  if(pending.current||busy||modal)return
  const saved=readHistory(),date=day(Date.now())
  if(!unlimited&&saved.rows.at(-1)?.date===date)return setProgress(saved)
  const number=saved.rows.length+1,result=getSpinResult(number)
  pending.current=result
  saveHistory([...saved.rows,{date,result}])
  setBusy(true)
  setAngle(destination(angle,result,number))
 }
 function finish(){
  if(!pending.current)return
  setModal({result:pending.current});pending.current=null
  setProgress(readHistory());setBusy(false)
 }
 const Dialog=modal?.result===PASS?PassModal:WinnerModal
 return <MotionConfig reducedMotion="user"><StaticSisuMartHeader/><main>
  <div className="campaign"><FloatingParticles/><div className="hero">
   <RewardCards/><section className="game flex flex-col items-center">
    <SpinWheel angle={angle} reduced={reduced} onStop={finish} spinning={busy}/>
    <SpinButton busy={busy} used={used} now={now} onSpin={spin}/>
   </section>
  </div>
  <div className="steps">{['Spin the wheel','Check your result','Claim your reward'].map((label,i)=><div key={label}><span><Icon name={['wheel','check','gift'][i]}/></span>{label}</div>)}</div>
  <p className="notice">Demo · Reward delivery requires verification</p>
  {temporary&&<p role="alert">Browser storage unavailable. Progress lasts only until you refresh.</p>}
  </div><div className="details">
   <SpinHistory rows={rows} open={result=>!busy&&setModal({result,history:true})}/>
   {process.env.NODE_ENV==='development'&&<label><input type="checkbox" checked={testing} onChange={e=>setTesting(e.target.checked)}/> Development only · Allow multiple spins</label>}
  </div></main>
  {modal&&<Dialog {...modal} now={now} close={()=>setModal(null)}/>}
 </MotionConfig>
}

