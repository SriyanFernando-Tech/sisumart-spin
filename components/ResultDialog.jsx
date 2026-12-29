import {useEffect,useRef} from 'react'
import {motion} from 'framer-motion'
import Icon from './Icon'

export default function ResultDialog({close,children}){
 const ref=useRef(null)
 useEffect(()=>{
  const dialog=ref.current
  dialog.showModal()
  return ()=>dialog.close()
 },[])
 return <dialog ref={ref} onCancel={close} aria-labelledby="result-title">
  <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="panel">
   <button className="close" aria-label="Close" onClick={close}><Icon name="close"/></button>
   {children}
  </motion.div>
 </dialog>
}
