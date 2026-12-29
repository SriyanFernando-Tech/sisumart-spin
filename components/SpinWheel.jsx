import {motion} from 'framer-motion'
import {segments, DATA_1_5GB, RELOAD_20, INACTIVE_50, INACTIVE_100} from '../lib/spinLogic'

function point(index, radius) {
 const a = index * Math.PI * 2 / segments.length
 return [+(260+radius*Math.sin(a)).toFixed(3), +(260-radius*Math.cos(a)).toFixed(3)]
}
const titles = {
 [DATA_1_5GB]: ['1.5GB','DATA','◈'],
 [RELOAD_20]: ['Rs.20','RELOAD','↗'],
 [INACTIVE_50]: ['Rs.50','UPCOMING','◷'],
 [INACTIVE_100]: ['Rs.100','UPCOMING','◷']
}
export default function SpinWheel({angle, reduced, onStop, spinning}) {
 return <div className="wheel" role="img" aria-label="Prize wheel with PASS, 1.5GB data, Rs.20 reload, and upcoming Rs.50 and Rs.100 reload segments. Segment sizes do not represent odds.">
  <svg className="rim" viewBox="0 0 520 520">
   <defs><linearGradient id="metal" x2=".3" y2="1">{['#fff','#bac0ce','#f7faff','#969fac','#f4f6ff','#adb3bf'].map((color,i)=><stop key={i} offset={i/5} stopColor={color}/>)}</linearGradient></defs>
   <circle cx="260" cy="260" r="256" fill="url(#metal)" stroke="#c4c9d4" strokeWidth="4"/>
   <circle cx="260" cy="260" r="233" fill="#101b39" stroke="#ffca48" strokeWidth="4"/>
   {Array.from({length:20},(_,i)=>{const [cx,cy]=point(i/2,244);return <circle className="led" style={{animationDelay:-i*.21+'s'}} key={i} cx={cx} cy={cy} r="6" fill="white"/>})}
  </svg>
  <motion.svg className="disc" viewBox="0 0 520 520" initial={false} animate={{rotate:angle}}
    transition={{duration:reduced?0:5,ease:[.19,.02,.13,1]}} onAnimationComplete={onStop}>
   <defs><radialGradient id="data" cx="260" cy="260" r="232"><stop stopColor="#ffdf77"/><stop offset="1" stopColor="#e29a16"/></radialGradient><radialGradient id="navy" cx="260" cy="260" r="232"><stop stopColor="#101b39"/><stop offset="1" stopColor="#234a88"/></radialGradient><radialGradient id="blue" cx="260" cy="260" r="232"><stop stopColor="#1246ab"/><stop offset="1" stopColor="#3987f5"/></radialGradient><radialGradient id="muted" cx="260" cy="260" r="232"><stop stopColor="#9eabc0"/><stop offset="1" stopColor="#64748e"/></radialGradient></defs>
   {segments.map((type,i)=>{
    const [x,y]=point(i,160)
    const fill=type===DATA_1_5GB||type===RELOAD_20?'data':type===INACTIVE_50||type===INACTIVE_100?'muted':i%2?'blue':'navy'
    const title=titles[type]
    return <g key={i}>
     <path d={`M260 260 L${point(i-.5,231)} A231 231 0 0 1 ${point(i+.5,231)} Z`} fill={`url(#${fill})`} stroke="#fff" strokeWidth="2"/>
     <motion.g initial={false} animate={{rotate:-angle}} style={{transformOrigin:'260px 260px',transformBox:'view-box'}} transition={{duration:reduced?0:5,ease:[.19,.02,.13,1]}}>
      <text x={x} y={y-14} textAnchor="middle" fill={fill==='data'?'#101b39':'white'} fontSize="18" fontWeight="800">{title?<><tspan>{title[2]} </tspan><tspan>{title[0]}</tspan><tspan x={x} dy="21" fontSize="13">{title[1]}</tspan></>:<tspan dy="8" fontSize="25">PASS</tspan>}</text>
     </motion.g>
    </g>
   })}
  </motion.svg>
  <div className="hub"><img src="/mark.svg" alt=""/>SM</div>
  <motion.svg className="pointer" viewBox="0 0 54 60" animate={spinning?{y:[0,-3,0]}:{y:0}} transition={spinning?{duration:.18,repeat:24}:{duration:.2}}>
   <path d="M6 3H48Q53 3 51 8L29 55Q27 59 25 55L3 8Q1 3 6 3Z" fill="#ffca48" stroke="#cc7908" strokeWidth="2"/>
   <path d="M26 51 6 6H48" fill="none" stroke="#fff3a6" strokeWidth="2.5"/>
  </motion.svg>
 </div>
}

