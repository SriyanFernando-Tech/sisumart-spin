import Icon from './Icon'

export default function RewardCards(){
 return <section className="intro">
  <h1><span className="sr-only">SisuMart </span>Spin &amp; Win</h1>
  <p>Spin the Wheel. Unlock Your Rewards!</p>
  <div className="banner">
   <div><b>1.5GB</b><strong>FREE DATA</strong></div>
   <img src="/phone.png" alt="" fetchPriority="high"/>
  </div>
  <strong className="daily flex items-center"><Icon name="calendar"/>1 free spin per day</strong>
 </section>
}
