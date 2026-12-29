import Icon from './Icon'
import DailyCountdown from './DailyCountdown'

export default function SpinButton({onSpin,busy,used,now}){
 return <>
  <button className="primary spin" disabled={!now || busy || used} onClick={onSpin}>
   {busy?'SPINNING…':used?'SPIN USED':<>SPIN &amp; WIN <Icon name="right"/></>}
  </button>
  <p className="status">{busy?'Spinning the wheel…':used?<DailyCountdown now={now}/>:now?'1 spin available today':'Checking availability…'}</p>
 </>
}
