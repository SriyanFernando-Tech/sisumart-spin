import {remaining} from '../lib/dateUtils'
export default function DailyCountdown({now}){
 return <span className="timer">Next spin in <b key={now}>{remaining(now)}</b></span>
}
