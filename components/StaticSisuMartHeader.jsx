'use client'
import {useEffect,useRef,useState} from 'react'
import Icon from './Icon'
const items=[['light','☀','Light Mode'],['dark','◐','Dark Mode'],['snow','❄','Snow Mode'],['festival','✦','Festival Mode'],['aurora','✧','Aurora Mode']]
export default function StaticSisuMartHeader({theme='light',onThemeChange=()=>{}}){
 const [open,setOpen]=useState(false),root=useRef(null),button=useRef(null),itemRefs=useRef([])
 useEffect(()=>{function outside(e){if(!root.current?.contains(e.target))setOpen(false)}function esc(e){if(e.key==='Escape'){setOpen(false);button.current?.focus()}}document.addEventListener('pointerdown',outside);document.addEventListener('keydown',esc);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',esc)}},[])
 function keyNav(e){if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();setOpen(true);const current=itemRefs.current.indexOf(document.activeElement),next=e.key==='ArrowDown'?(current+1)%items.length:(current<=0?items.length-1:current-1);itemRefs.current[next]?.focus()}}
 return <header><div className="bar flex items-center justify-between">
  <strong className="logo flex items-center"><img src="/mark.svg" alt="S"/>isuMart</strong>
  <span className="nav pill blue"><Icon name="home"/>Home</span><span className="nav"><Icon name="grid"/>Shop</span><span className="nav"><Icon name="grid"/>Categories<Icon name="down"/></span><span className="nav"><Icon name="people"/>Suppliers</span><span className="nav"><Icon name="about"/>About</span><span className="search pill"><Icon name="search"/>Search for products, shops or</span>
  {['heart','cart'].map(name=><span className="count" key={name}><Icon name={name}/><small>0</small></span>)}<span className="pill account"><Icon name="user"/>Login</span><span className="pill account blue"><Icon name="people"/>Register</span><span className="language"><Icon name="globe"/><Icon name="down"/></span>
  <div className="theme-picker" ref={root} onKeyDown={keyNav}><button ref={button} className="theme-trigger" aria-label="Choose page theme" aria-haspopup="menu" aria-expanded={open} onClick={()=>setOpen(x=>!x)}><span aria-hidden>◐</span></button>
   {open&&<div className="theme-menu" role="menu" aria-label="Page themes">{items.map(([id,icon,label],i)=><button key={id} ref={e=>itemRefs.current[i]=e} role="menuitemradio" aria-checked={theme===id} className="theme-option" onClick={()=>{onThemeChange(id);setOpen(false);button.current?.focus()}}><span className="theme-icon" aria-hidden>{icon}</span><span>{label}</span>{theme===id&&<span className="theme-check" aria-label="Selected">✓</span>}</button>)}</div>}
  </div>
 </div></header>
}

