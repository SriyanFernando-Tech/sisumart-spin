import {useEffect,useRef} from 'react'
import confetti from 'canvas-confetti'
import {motion,useReducedMotion} from 'framer-motion'
import {rewards} from '../lib/rewardConfig'
import ResultDialog from './ResultDialog'
export default function WinnerModal({result,close,history}){
 const canvas=useRef(null),reduced=useReducedMotion()
 useEffect(()=>{if(reduced)return;const burst=confetti.create(canvas.current,{resize:true});burst({particleCount:115,spread:110,origin:{y:.68},colors:['#ffbd30','#3987f5','#ed5287','#1ed5ba']});return()=>burst.reset()},[reduced])
 const reward=rewards[result]
 return <ResultDialog close={close}><canvas ref={canvas} className="confetti"/><div className="box" aria-hidden>✦ <i/> ✦</div><h2 id="result-title">Congratulations!</h2><motion.strong className="prize" initial={{scale:.8}} animate={{scale:1}}>You won {reward}!</motion.strong><p>Reward claims are subject to verification. No recharge or data has been transferred.</p><button className="primary" onClick={close}>Close</button></ResultDialog>
}
