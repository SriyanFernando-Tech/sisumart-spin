import Icon from './Icon'
export default function FloatingParticles(){
 return <div className="particles" aria-hidden>
  {Array.from({length:16},(_,i)=><i key={i} style={{left:(i*37%98)+'%',top:(i*17%94)+'%',animationDelay:-i+'s'}}>
   {i%5===0 && <Icon name={i%2?'gift':'signal'}/>}
  </i>)}
 </div>
}
