import {rewards} from '../lib/rewardConfig'
export default function SpinHistory({rows,open}){
 return <section>
  <h2>My spin history</h2>
  {rows.length?<ol className="history">{rows.slice().reverse().map(({date,result},i)=>
   <li key={i}><button onClick={()=>open(result)}><span>#{rows.length-i} · {date}</span><strong>{rewards[result]}</strong></button></li>
  )}</ol>:<p>Your results will appear here after your first spin.</p>}
 </section>
}
