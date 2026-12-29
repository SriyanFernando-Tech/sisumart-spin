import Icon from './Icon'

export default function StaticSisuMartHeader(){
 return <header inert><div className="bar flex items-center justify-between">
  <strong className="logo flex items-center"><img src="/mark.svg" alt="S"/>isuMart</strong>
  <span className="nav pill blue"><Icon name="home"/>Home</span>
  <span className="nav"><Icon name="grid"/>Shop</span>
  <span className="nav"><Icon name="grid"/>Categories<Icon name="down"/></span>
  <span className="nav"><Icon name="people"/>Suppliers</span>
  <span className="nav"><Icon name="about"/>About</span>
  <span className="search pill"><Icon name="search"/>Search for products, shops or</span>
  {['heart','cart'].map(name=><span className="count" key={name}><Icon name={name}/><small>0</small></span>)}
  <span className="pill account"><Icon name="user"/>Login</span>
  <span className="pill account blue"><Icon name="people"/>Register</span>
  <span className="language"><Icon name="globe"/><Icon name="down"/></span>
 </div></header>
}
