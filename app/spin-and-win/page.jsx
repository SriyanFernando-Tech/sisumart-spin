'use client'

import {useEffect,useRef,useState} from 'react'
import {MotionConfig,useReducedMotion} from 'framer-motion'
import StaticSisuMartHeader from '../../components/StaticSisuMartHeader'
import SpinWheel from '../../components/SpinWheel'
import SpinButton from '../../components/SpinButton'
import RewardCards from '../../components/RewardCards'
import FloatingParticles from '../../components/FloatingParticles'
import SpinHistory from '../../components/SpinHistory'
import GameRules from '../../components/GameRules'
import WinnerModal from '../../components/WinnerModal'
import PassModal from '../../components/PassModal'
import Icon from '../../components/Icon'
import {day} from '../../lib/dateUtils'
import {readHistory,saveHistory} from '../../lib/localStorage'
import {destination,getSpinResult,PASS} from '../../lib/spinLogic'

const themes=['light','dark','snow','festival','aurora']
export default function Game(){
 const [now,setNow]=useState(0),[{rows,temporary},setProgress]=useState({rows:[]})
 const [angle,setAngle]=useState(0),[busy,setBusy]=useState(false),[modal,setModal]=useState(null),[theme,setTheme]=useState('light')
 const pending=useRef(null),reduced=useReducedMotion(),used=rows.at(-1)?.date===day(now)
 useEffect(()=>{try{const saved=localStorage.getItem('sisumart:theme:v1');if(themes.includes(saved))setTheme(saved)}catch{}
  function sync(){setNow(Date.now());if(!pending.current)setProgress(readHistory())}
  sync();const timer=setInterval(()=>setNow(Date.now()),1000);window.addEventListener('storage',sync);window.addEventListener('focus',sync)
  return()=>{clearInterval(timer);window.removeEventListener('storage',sync);window.removeEventListener('focus',sync)}
 },[])
 function changeTheme(value){setTheme(value);try{localStorage.setItem('sisumart:theme:v1',value)}catch{}}
 function spin(){if(pending.current||busy||modal)return;const saved=readHistory(),date=day(Date.now());if(saved.rows.at(-1)?.date===date)return setProgress(saved);const number=saved.rows.length+1,result=getSpinResult(number);pending.current=result;saveHistory([...saved.rows,{date,result}]);setBusy(true);setAngle(destination(angle,result,number))}
 function finish(){if(!pending.current)return;setModal({result:pending.current});pending.current=null;setProgress(readHistory());setBusy(false)}
 const Dialog=modal?.result===PASS?PassModal:WinnerModal
 return <MotionConfig reducedMotion="user"><div className="app-shell" data-theme={theme}><StaticSisuMartHeader theme={theme} onThemeChange={changeTheme}/><main>
  <div className={`campaign theme-${theme}`}>{theme==='snow'&&<div className="snow-layer" aria-hidden>{Array.from({length:32},(_,i)=><i key={i} style={{'--x':(i*37%100)+'%','--delay':-(i%11)+'s','--speed':8+i%9+'s','--size':3+i%5+'px'}}/>)}</div>}
  {theme==='festival'&&<div className="festival-layer" aria-hidden>{Array.from({length:18},(_,i)=><i key={i} style={{left:(i*29%100)+'%',top:(i*17%100)+'%',animationDelay:-(i%7)+'s'}}/>)}</div>}<FloatingParticles/>
  <div className="hero"><RewardCards/><section className="game flex flex-col items-center"><SpinWheel angle={angle} reduced={reduced} onStop={finish} spinning={busy}/><SpinButton busy={busy} used={used} now={now} onSpin={spin}/></section></div>
  <div className="steps">{['Spin the wheel','Check your result','Claim your reward'].map((label,i)=><div key={label}><span><Icon name={['wheel','check','gift'][i]}/></span>{label}</div>)}</div>
  <p className="notice">Demo · Reward delivery requires verification</p>{temporary&&<p role="alert">Browser storage unavailable. Progress lasts only until you refresh.</p>}
  </div><div className="details"><GameRules/><SpinHistory rows={rows} open={result=>!busy&&setModal({result,history:true})}/></div></main>{modal&&<Dialog {...modal} now={now} close={()=>setModal(null)}/>}</div></MotionConfig>
}

