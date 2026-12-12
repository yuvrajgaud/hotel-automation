import React, { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowRight, BadgeCheck, Bell, Check, ChefHat, ChevronDown, Clock3, CookingPot, CreditCard, Gift, IndianRupee, MapPin, Minus, Plus, QrCode, Search, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Sparkles, Store, Truck, Utensils, X } from 'lucide-react'

const menuItems = [
  { id: 1, name: 'Pav Bhaji', category: 'Street Food', price: 160, emoji: '🍲', desc: 'Mumbai-style buttery bhaji with toasted pav', popular: true },
  { id: 2, name: 'Samosa Chaat', category: 'Street Food', price: 90, emoji: '🥙', desc: 'Crispy samosa, yogurt, chutneys & sev', popular: true },
  { id: 3, name: 'Paneer Tikka', category: 'Starters', price: 240, emoji: '🧀', desc: 'Tandoori paneer with mint chutney' },
  { id: 4, name: 'Veg Manchurian', category: 'Starters', price: 190, emoji: '🥘', desc: 'Crispy vegetable balls in tangy sauce' },
  { id: 5, name: 'Dal Makhani', category: 'Main Course', price: 320, emoji: '🍛', desc: 'Slow-cooked black lentils, finished with cream', popular: true },
  { id: 6, name: 'Paneer Butter Masala', category: 'Main Course', price: 290, emoji: '🍲', desc: 'Paneer in a rich tomato and butter gravy' },
  { id: 7, name: 'Butter Naan', category: 'Breads', price: 55, emoji: '🫓', desc: 'Soft tandoor-baked naan brushed with butter' },
  { id: 8, name: 'Jeera Rice', category: 'Rice & Biryani', price: 150, emoji: '🍚', desc: 'Fluffy basmati rice tempered with cumin' },
  { id: 9, name: 'Rasmalai', category: 'Sweets', price: 120, emoji: '🍮', desc: 'Soft chenna patties in saffron milk', popular: true },
  { id: 10, name: 'Gulab Jamun', category: 'Sweets', price: 80, emoji: '🍡', desc: 'Two warm khoya dumplings in sugar syrup' },
  { id: 11, name: 'Mango Lassi', category: 'Beverages', price: 110, emoji: '🥭', desc: 'Chilled creamy mango yogurt drink' },
  { id: 12, name: 'Masala Chaas', category: 'Beverages', price: 50, emoji: '🥛', desc: 'Refreshing spiced buttermilk' },
  { id: 13, name: 'Modak', category: 'Sweets', price: 140, emoji: '🥟', desc: 'Traditional sweet dumplings with a coconut-jaggery filling', popular: true },
  { id: 14, name: 'Idli', category: 'Street Food', price: 90, emoji: '🍚', desc: 'Soft steamed idlis served with chutney and sambar' },
  { id: 15, name: 'Vadapav', category: 'Street Food', price: 45, emoji: '🍔', desc: 'Mumbai-style potato vada tucked into a soft pav' },
  { id: 16, name: 'Samosa', category: 'Street Food', price: 35, emoji: '🥟', desc: 'Crispy golden pastry with a spiced potato filling' },
]
const initialOrders = [
  { id: 'SS-2047', table: 'T04', type: 'Dine-In', customer: 'Aarav Shah', phone: '98****1284', items: [{ name: 'Pav Bhaji', qty: 2, note: 'Pyaaz kam, + Extra butter' }, { name: 'Masala Chaas', qty: 1, note: 'Regular' }], total: 370, status: 'COOKING', time: '8:42 PM', created: Date.now() - 91000 },
  { id: 'SS-2046', table: 'T11', type: 'Dine-In', customer: 'Meera Patel', phone: '97****4402', items: [{ name: 'Dal Makhani', qty: 1, note: 'Less spicy' }, { name: 'Butter Naan', qty: 3, note: 'Extra butter' }], total: 485, status: 'NEW', time: '8:39 PM', created: Date.now() - 240000 },
  { id: 'SS-2045', table: 'TAKEAWAY', type: 'Takeaway', customer: 'Rohan Joshi', phone: '99****7610', items: [{ name: 'Samosa Chaat', qty: 2, note: 'No onion' }, { name: 'Rasmalai', qty: 2, note: 'Chilled' }], total: 420, status: 'READY', time: '8:31 PM', created: Date.now() - 700000 },
]
const statusFlow = ['NEW', 'COOKING', 'READY', 'SERVED']
const money = n => `₹${Number(n).toLocaleString('en-IN')}`

function Header({ view, setView }) {
  const modes = [{ id: 'menu', label: 'Customer QR Menu', icon: QrCode }, { id: 'owner', label: 'Owner Dashboard & KDS', icon: Store }, { id: 'tracker', label: 'Live Order Tracker', icon: Activity }]
  return <header className="sticky top-0 z-30 border-b border-white/70 bg-white/85 backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-7">
      <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-wine text-white"><Utensils size={20}/></div><div><p className="font-black tracking-tight text-slate-900">Sharma Sweets <span className="text-wine">& Restaurant</span></p><p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Hospitality, made delightful</p></div></div>
      <div className="flex flex-wrap rounded-2xl bg-slate-100 p-1">{modes.map(({id,label,icon:Icon}) => <button key={id} onClick={()=>setView(id)} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition md:text-sm ${view===id?'bg-white text-wine shadow-sm':'text-slate-500 hover:text-slate-800'}`}><Icon size={15}/><span className="hidden sm:inline">{label}</span><span className="sm:hidden">{id==='menu'?'Menu':id==='owner'?'Owner':'Track'}</span></button>)}</div>
    </div>
  </header>
}

const heroSlides = [
  { name: 'Modak', tag: '01 / 04   SWEET TRADITION', desc: 'Delicate, melt-in-your-mouth modaks made with a touch of tradition and a whole lot of love.', price: 140, image: 'https://images.unsplash.com/photo-1605197161470-5d6c7f9f3f7b?auto=format&fit=crop&w=1200&q=90', fallback: '🥟' },
  { name: 'Idli', tag: '02 / 04   SOUTH INDIAN FAVOURITE', desc: 'Soft, pillowy idlis served fresh with coconut chutney and our signature sambar.', price: 90, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=90', fallback: '🍚' },
  { name: 'Vadapav', tag: '03 / 04   MUMBAI CLASSIC', desc: 'A golden potato vada tucked into a soft pav, finished with fiery chutneys.', price: 45, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1200&q=90', fallback: '🍔' },
  { name: 'Samosa', tag: '04 / 04   GOLDEN CLASSIC', desc: 'Golden, shatteringly crisp pastry wrapped around a boldly spiced filling. Every bite is comfort.', price: 35, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=90', fallback: '🥟' },
]

function HeroCarousel({ onQuickOrder }) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setActive(v => (v + 1) % heroSlides.length), 6500)
    return () => clearInterval(timer)
  }, [])
  const slide = heroSlides[active]
  return <section className="editorial-hero">
    <div className="editorial-nav">
      <div className="editorial-brand">SHARMA<span> SWEETS</span></div>
      <div className="editorial-links"><a href="#menu">Bite now</a><a href="#menu">Crunch it</a><a href="#menu">Today’s menu</a><a className="book-link" href="#menu">Order a table</a></div>
      <span className="hero-menu-badge"><QrCode size={13}/> DIGITAL MENU · T07</span>
    </div>
    <div className="hero-stage" key={active}>
      <div className="hero-copy">
        <p className="hero-kicker">{slide.tag}</p>
        <h1>{slide.name}</h1>
        <p className="hero-description">{slide.desc}</p>
        <div className="hero-price">FROM <strong>₹{slide.price}</strong></div>
        <button className="hero-order" onClick={() => onQuickOrder(slide.name)}>ORDER NOW <span>↗</span></button>
      </div>
      <div className="hero-art-wrap">
        <div className="hero-art-glow" />
        <div className="hero-watermark">SHARMA</div>
        <img className="hero-food" src={slide.image} alt={slide.name} onError={e => { e.currentTarget.style.display='none'; e.currentTarget.nextSibling.style.display='grid' }} />
        <div className="hero-food-fallback">{slide.fallback}</div>
      </div>
    </div>
    <div className="hero-controls"><div className="hero-dots">{heroSlides.map((x,i)=><button aria-label={`Show ${x.name}`} key={x.name} onClick={()=>setActive(i)} className={active===i?'active':''}/>)}</div><div className="hero-arrows"><button aria-label="Previous slide" onClick={()=>setActive(v=>(v+heroSlides.length-1)%heroSlides.length)}>←</button><button aria-label="Next slide" onClick={()=>setActive(v=>(v+1)%heroSlides.length)}>→</button></div></div>
  </section>
}

function CustomerMenu({ onPlaceOrder, latestOrder }) {
  const [verified, setVerified] = useState(true)
  const [orderType, setOrderType] = useState('Dine-In')
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [selected, setSelected] = useState(null)
  const [qty, setQty] = useState(1)
  const [custom, setCustom] = useState({ onion: false, butter: false, spicy: false })
  const [toast, setToast] = useState('')
  const categories = ['All', 'Street Food', 'Starters', 'Main Course', 'Breads', 'Rice & Biryani', 'Sweets', 'Beverages']
  const visible = menuItems.filter(x => (category==='All'||x.category===category) && `${x.name} ${x.category}`.toLowerCase().includes(search.toLowerCase()))
  const total = cart.reduce((s,x)=>s+x.price*x.qty,0)
  const count = cart.reduce((s,x)=>s+x.qty,0)
  const addItem = () => {
    if (!selected) return
    const notes = [custom.onion?'Pyaaz kam':null,custom.butter?'Extra butter':null,custom.spicy?'Less spicy':null].filter(Boolean).join(', ') || 'Regular'
    const key = `${selected.id}-${notes}`
    setCart(prev => { const found=prev.find(x=>x.key===key); return found?prev.map(x=>x.key===key?{...x,qty:x.qty+qty}:x):[...prev,{key,id:selected.id,name:selected.name,price:selected.price+(custom.butter?20:0),qty,note:notes}] })
    setSelected(null); setQty(1); setCustom({onion:false,butter:false,spicy:false})
    setToast(`${selected.name} added to your order`); setTimeout(()=>setToast(''),2200)
  }
  const place = () => { if (!verified || !cart.length) return; onPlaceOrder({type:orderType,items:cart.map(({name,qty,note})=>({name,qty,note})),total,table:orderType==='Dine-In'?'T07':orderType==='Takeaway'?'TAKEAWAY':'DELIVERY',customer:'Guest Customer',phone:'98****1284'}); setCart([]) }
  return <div className="mx-auto max-w-7xl px-4 py-6 md:px-7 md:py-8">
    <HeroCarousel onQuickOrder={(name) => { const item=menuItems.find(x=>x.name===name); if(item){setSelected(item);setQty(1)} else {setCategory('All');setSearch(name)} }} />
    <div className={`mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${verified?'border-emerald-200 bg-emerald-50':'border-rose-200 bg-rose-50'}`}><div className="flex items-center gap-3">{verified?<ShieldCheck className="text-emerald-600"/>:<MapPin className="text-rose-600"/>}<div><p className={`text-sm font-extrabold ${verified?'text-emerald-800':'text-rose-800'}`}>{verified?'Verified: Inside Restaurant':'Blocked: Outside 50m radius'}</p><p className={`text-xs ${verified?'text-emerald-700':'text-rose-700'}`}>{verified?'Your location is verified. You can place an order.':'Ordering is disabled until your location is verified.'}</p></div></div><button onClick={()=>setVerified(v=>!v)} className={`rounded-xl px-4 py-2 text-xs font-bold ${verified?'bg-white text-emerald-700':'bg-rose-700 text-white'}`}>Location Check: {verified?'ON':'OFF'}</button></div>
    <div id="menu" className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-wine">Explore our menu</p><h2 className="mt-1 text-2xl font-black text-slate-900">What are you craving?</h2></div><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search dishes..." className="w-48 rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-wine sm:w-60"/></div></div>
        <div className="mb-5 flex gap-2 overflow-x-auto pb-1">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold ${category===c?'bg-wine text-white':'bg-white text-slate-500 ring-1 ring-slate-200 hover:ring-wine'}`}>{c}</button>)}</div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visible.map(item=><button key={item.id} onClick={()=>{setSelected(item);setQty(1)}} className="card group flex gap-3 p-3 text-left transition hover:-translate-y-1 hover:shadow-lg"><div className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-50 to-rose-100 text-4xl">{item.emoji}</div><div className="flex min-w-0 flex-1 flex-col"><div className="flex items-start justify-between gap-1"><h3 className="font-extrabold text-slate-800">{item.name}</h3>{item.popular&&<span className="rounded-full bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">POPULAR</span>}</div><p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{item.desc}</p><div className="mt-auto flex items-center justify-between pt-2"><span className="font-black text-wine">{money(item.price)}</span><span className="grid h-7 w-7 place-items-center rounded-lg bg-rose-50 text-wine group-hover:bg-wine group-hover:text-white"><Plus size={16}/></span></div></div></button>)}</div>
        {visible.length===0&&<div className="card p-10 text-center text-sm text-slate-500">No dishes found. Try another search.</div>}
      </section>
      <aside className="lg:sticky lg:top-24 lg:self-start"><div className="card overflow-hidden"><div className="border-b border-slate-100 p-5"><div className="flex items-center justify-between"><h3 className="text-lg font-black">Your order</h3><span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-wine">{count} items</span></div><div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">{[{v:'Dine-In',i:Utensils},{v:'Takeaway',i:ShoppingBag},{v:'Home Delivery',i:Truck}].map(({v,i:Icon})=><button key={v} onClick={()=>setOrderType(v)} className={`flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-[10px] font-bold ${orderType===v?'bg-white text-wine shadow-sm':'text-slate-500'}`}><Icon size={15}/>{v==='Home Delivery'?'Delivery':v}</button>)}</div></div>
        <div className="max-h-72 space-y-3 overflow-y-auto p-5">{cart.length?cart.map(x=><div key={x.key} className="flex items-start justify-between gap-2"><div><p className="text-sm font-bold text-slate-800">{x.name} <span className="text-slate-400">×{x.qty}</span></p><p className="mt-0.5 text-[11px] text-slate-400">{x.note}</p></div><div className="text-right"><p className="text-sm font-extrabold">{money(x.price*x.qty)}</p><button onClick={()=>setCart(p=>p.filter(y=>y.key!==x.key))} className="text-[10px] font-bold text-rose-500">Remove</button></div></div>):<div className="py-8 text-center"><ShoppingCart className="mx-auto text-slate-300" size={30}/><p className="mt-2 text-sm font-bold text-slate-500">Your cart is empty</p><p className="text-xs text-slate-400">Add something delicious!</p></div>}</div>
        <div className="border-t border-slate-100 bg-slate-50/80 p-5"><div className="mb-3 flex justify-between text-sm text-slate-500"><span>Subtotal</span><span>{money(total)}</span></div><div className="mb-4 flex justify-between text-base font-black"><span>Total</span><span className="text-wine">{money(total)}</span></div><button disabled={!verified||!cart.length} onClick={place} className="btn-primary flex w-full items-center justify-center gap-2">PLACE ORDER <span>•</span> {money(total)} <ArrowRight size={16}/></button><p className="mt-2 text-center text-[10px] text-slate-400">{!verified?'Verify your location to continue':'Taxes included where applicable'}</p></div></div>
        {latestOrder&&<div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"><p className="text-xs font-bold text-emerald-800">Latest order confirmed</p><p className="mt-1 text-lg font-black text-emerald-900">#{latestOrder.id}</p><p className="text-xs text-emerald-700">Track your order from the top navigation.</p></div>}
      </aside>
    </div>
    {selected&&<div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={()=>setSelected(null)}><div className="w-full max-w-md rounded-t-[28px] bg-white p-6 shadow-2xl sm:rounded-[28px]" onClick={e=>e.stopPropagation()}><div className="mb-4 flex items-start justify-between"><div className="flex items-center gap-3"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-50 text-3xl">{selected.emoji}</div><div><h3 className="text-xl font-black">{selected.name}</h3><p className="text-sm font-bold text-wine">{money(selected.price)}</p></div></div><button onClick={()=>setSelected(null)} className="rounded-full bg-slate-100 p-2"><X size={17}/></button></div><p className="mb-5 text-sm text-slate-500">{selected.desc}</p><p className="mb-3 text-xs font-black uppercase tracking-wider text-slate-500">Customize your dish</p><div className="space-y-3">{[{k:'onion',l:'Less Onion / Pyaaz kam',d:'No extra charge'},{k:'butter',l:'Extra Butter',d:'+ ₹20'},{k:'spicy',l:'Less Spicy',d:'No extra charge'}].map(x=><label key={x.k} className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-50 p-3"><div><p className="text-sm font-bold">{x.l}</p><p className="text-xs text-slate-400">{x.d}</p></div><input type="checkbox" checked={custom[x.k]} onChange={e=>setCustom(p=>({...p,[x.k]:e.target.checked}))} className="h-4 w-4 accent-[#7A1C33]"/></label>)}</div><div className="mt-5 flex items-center justify-between"><span className="text-sm font-bold text-slate-600">Quantity</span><div className="flex items-center gap-4 rounded-xl bg-slate-100 p-1"><button onClick={()=>setQty(q=>Math.max(1,q-1))} className="rounded-lg bg-white p-2"><Minus size={15}/></button><b>{qty}</b><button onClick={()=>setQty(q=>q+1)} className="rounded-lg bg-white p-2"><Plus size={15}/></button></div></div><button onClick={addItem} className="btn-primary mt-5 w-full">ADD TO ORDER · {money((selected.price+(custom.butter?20:0))*qty)}</button></div></div>}
    {toast&&<div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xl">✓ {toast}</div>}
  </div>
}

function StatCard({label,value,sub,icon:Icon,tint}) { return <div className="card p-5"><div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-500">{label}</span><span className={`grid h-10 w-10 place-items-center rounded-xl ${tint}`}><Icon size={19}/></span></div><p className="mt-3 text-3xl font-black tracking-tight text-slate-900">{value}</p><p className="mt-1 text-xs text-slate-400">{sub}</p></div> }
function OwnerDashboard({ orders, setOrders, revenue, onPromo }) {
  const [crmOpen,setCrmOpen]=useState(false)
  const [now,setNow]=useState(Date.now())
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])
  const cycle = id => setOrders(prev=>prev.map(o=>o.id===id?{...o,status:statusFlow[(statusFlow.indexOf(o.status)+1)%statusFlow.length]}:o))
  const statusStyle = s => s==='NEW'?'bg-pink-100 text-pink-700':s==='COOKING'?'bg-amber-100 text-amber-800':s==='READY'?'bg-emerald-100 text-emerald-700':'bg-slate-100 text-slate-600'
  const elapsed = created => {const sec=Math.max(0,Math.floor((now-created)/1000));return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`}
  return <div className="mx-auto max-w-7xl px-4 py-7 md:px-7"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-black uppercase tracking-[.18em] text-wine">Restaurant operations</p><h1 className="mt-1 text-3xl font-black tracking-tight">Owner Dashboard <span className="text-slate-300">/</span> KDS</h1><p className="mt-1 text-sm text-slate-500">A live overview of your restaurant at a glance.</p></div><div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"/> LIVE SYSTEM</div></div>
    <div className="mb-6 grid gap-4 sm:grid-cols-3"><StatCard label="Total Orders" value={52+orders.length-initialOrders.length} sub="Today's orders · +12% vs yesterday" icon={ShoppingBag} tint="bg-violet-50 text-violet-600"/><StatCard label="Today's Revenue" value={money(24600+revenue)} sub="Including newly placed orders" icon={IndianRupee} tint="bg-emerald-50 text-emerald-600"/><StatCard label="Active Tables" value="11/16" sub="5 tables available" icon={Utensils} tint="bg-orange-50 text-orange-600"/></div>
    <div className="grid gap-5 xl:grid-cols-[1.05fr_.95fr]"><section className="card overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-black">Owner Live Orders</h2><p className="mt-1 text-xs text-slate-400">Manage incoming orders and status</p></div><span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-wine">{orders.length} orders</span></div><div className="divide-y divide-slate-100">{orders.map(o=><div key={o.id} className="p-5"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="font-black text-slate-900">#{o.id}</p><p className="mt-0.5 text-xs text-slate-400">{o.table} · {o.customer} · {o.time}</p></div><button onClick={()=>cycle(o.id)} className={`pill ${statusStyle(o.status)}`} title="Click to cycle status">{o.status} ↻</button></div><div className="mt-3 flex flex-wrap items-center justify-between gap-2"><p className="text-xs leading-5 text-slate-600">{o.items.map(i=>`${i.name} ×${i.qty}`).join(' · ')}</p><b className="text-sm">{money(o.total)}</b></div></div>)}</div></section>
    <section className="card overflow-hidden bg-slate-950 text-white"><div className="flex items-center justify-between border-b border-white/10 p-5"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-400/15 text-amber-300"><ChefHat size={21}/></div><div><h2 className="font-black">Kitchen Display Screen</h2><p className="text-xs text-slate-400">Live preparation tickets</p></div></div><span className="pill bg-emerald-400/15 text-emerald-300">KITCHEN LIVE</span></div><div className="space-y-3 p-4">{orders.filter(o=>o.status!=='SERVED').map(o=><div key={o.id} className="rounded-2xl border border-white/10 bg-white/[.06] p-4"><div className="mb-3 flex items-center justify-between"><div><p className="text-sm font-black">#{o.id} <span className="ml-1 text-xs font-medium text-slate-400">{o.table}</span></p><p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">{o.type}</p></div><span className={`pill ${o.status==='NEW'?'bg-pink-400/15 text-pink-300':o.status==='READY'?'bg-emerald-400/15 text-emerald-300':'bg-amber-400/15 text-amber-300'}`}>{o.status}</span></div>{o.items.map((i,idx)=><div key={idx} className="mb-2 flex items-start justify-between gap-2 text-sm"><span className="font-bold">{i.name} <span className="text-amber-300">×{i.qty}</span><span className="mt-0.5 block text-xs font-semibold text-amber-200">{i.note}</span></span><Check size={15} className="mt-1 text-slate-500"/></div>)}<div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs"><span className="flex items-center gap-1.5 text-slate-400"><Clock3 size={13}/> Prep timer</span><span className="font-mono font-bold text-amber-300">{elapsed(o.created)}</span></div></div>)}{!orders.length&&<p className="py-8 text-center text-sm text-slate-400">No active tickets.</p>}</div></section></div>
    <section className="card mt-5 overflow-hidden"><button onClick={()=>setCrmOpen(v=>!v)} className="flex w-full items-center justify-between p-5 text-left"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Smartphone size={19}/></div><div><h2 className="font-black">CRM & Google Sheets Sync Preview</h2><p className="text-xs text-slate-400">Customer log and promotional outreach</p></div></div><ChevronDown className={`text-slate-400 transition ${crmOpen?'rotate-180':''}`}/></button>{crmOpen&&<div className="overflow-x-auto border-t border-slate-100 p-5"><table className="w-full min-w-[520px] text-left text-sm"><thead className="text-[10px] uppercase tracking-wider text-slate-400"><tr><th className="pb-3">Order ID</th><th className="pb-3">Customer</th><th className="pb-3">Phone</th><th className="pb-3">Total</th><th className="pb-3">Action</th></tr></thead><tbody>{orders.map(o=><tr key={o.id} className="border-t border-slate-100"><td className="py-3 font-bold">#{o.id}</td><td className="py-3">{o.customer}</td><td className="py-3 text-slate-500">{o.phone}</td><td className="py-3 font-bold">{money(o.total)}</td><td className="py-3"><button onClick={()=>onPromo(o)} className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"><Gift size={13}/> Send WhatsApp Promo Offer</button></td></tr>)}</tbody></table><p className="mt-3 text-[10px] text-slate-400">Demo preview only — connect Google Sheets / WhatsApp Business API for production sync.</p></div>}</section>
  </div>
}

function Tracker({ order, onNext }) {
  const steps=[{title:'Order Received',sub:'We have received your order',time:'0:00',icon:ShoppingBag},{title:'Kitchen Preparing',sub:'Our chefs are preparing your food',time:'~5 min',icon:CookingPot},{title:'Ready at Counter',sub:'Your order is ready to be served',time:'~12 min',icon:Bell},{title:'Served at Table',sub:'Enjoy your delicious meal!',time:'~15 min',icon:Check}]
  const current=order?.step??1
  return <div className="mx-auto max-w-3xl px-4 py-8 md:px-7"><div className="mb-6 text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-rose-50 text-wine"><Activity size={30}/></div><p className="text-xs font-black uppercase tracking-[.2em] text-wine">Live order tracking</p><h1 className="mt-2 text-3xl font-black tracking-tight">Your food is on its way!</h1><p className="mt-2 text-sm text-slate-500">Sit back and relax. We'll keep you updated.</p></div>
    <div className="card p-6 md:p-8"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5"><div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">Order number</p><p className="mt-1 text-3xl font-black text-wine">#{order?.id||'SS-2047'}</p></div><div className="rounded-xl bg-emerald-50 px-4 py-2 text-right"><p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Order total</p><p className="text-lg font-black text-emerald-800">{money(order?.total||370)}</p></div></div>
      <div className="my-6 rounded-2xl bg-gradient-to-r from-violet-50 to-emerald-50 p-4"><div className="flex items-center justify-between"><div><p className="text-xs font-bold text-slate-500">{current===3?'Ready for pickup':current===4?'Order completed':'Estimated time'}</p><p className="mt-1 text-2xl font-black text-slate-900">{current===4?'Enjoy your meal!':current===3?'Ready now':'10–15 mins'}</p></div><div className="text-4xl">{current===4?'🎉':current===3?'🍽️':'🧑‍🍳'}</div></div></div>
      <div className="space-y-0">{steps.map((s,i)=>{const done=i<current,active=i===current;const Icon=s.icon;return <div key={s.title} className="relative flex gap-4 pb-7 last:pb-0"><div className="relative flex flex-col items-center"><div className={`z-10 grid h-11 w-11 place-items-center rounded-2xl ${done?'bg-emerald-500 text-white':active?'bg-wine text-white shadow-lg shadow-rose-900/20':'bg-slate-100 text-slate-400'}`}>{done?<Check size={19}/>:<Icon size={19}/>}</div>{i!==3&&<div className={`absolute top-11 h-[calc(100%-8px)] w-0.5 ${done?'bg-emerald-400':'bg-slate-200'}`}/>}</div><div className="flex-1 pt-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className={`font-extrabold ${done||active?'text-slate-900':'text-slate-400'}`}>{s.title}</h3><span className={`text-xs font-bold ${done?'text-emerald-600':active?'text-wine':'text-slate-300'}`}>{done?'Completed':active?'In progress':s.time}</span></div><p className="mt-1 text-xs text-slate-400">{s.sub}</p>{active&&<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-2/3 animate-pulse rounded-full bg-wine"/></div>}</div></div>})}</div>
      <button onClick={onNext} disabled={current>=4} className="btn-primary mt-8 flex w-full items-center justify-center gap-2">{current>=4?'ORDER COMPLETED':'SIMULATE NEXT STEP'} <ArrowRight size={16}/></button><p className="mt-3 text-center text-[10px] text-slate-400">Demo control: advance the order to preview each live status.</p>
    </div>
    <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400"><BadgeCheck size={14} className="text-emerald-500"/> Secure order · Sharma Sweets & Restaurant</div>
  </div>
}

export default function App() {
  const [view,setView]=useState('menu')
  const [orders,setOrders]=useState(initialOrders)
  const [revenue,setRevenue]=useState(0)
  const [activeOrderId,setActiveOrderId]=useState('SS-2047')
  const [toast,setToast]=useState('')
  const activeOrder=orders.find(o=>o.id===activeOrderId)||orders[0]
  const placeOrder = data => {
    const id=`SS-${2048+orders.filter(o=>Number(o.id.split('-')[1])>=2048).length}`
    const order={...data,id,status:'NEW',time:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),created:Date.now(),step:1}
    setOrders(prev=>[order,...prev]);setRevenue(v=>v+data.total);setActiveOrderId(id);setView('tracker');setToast(`Order #${id} placed successfully!`);setTimeout(()=>setToast(''),3500)
  }
  const updateStep=()=>{if(!activeOrder)return;setOrders(prev=>prev.map(o=>o.id===activeOrder.id?{...o,step:Math.min(4,(o.step||1)+1),status:(o.step||1)>=3?'SERVED':(o.step||1)===2?'READY':'COOKING'}:o))}
  const promo=o=>{setToast(`WhatsApp promo offer queued for ${o.phone}`);setTimeout(()=>setToast(''),2800)}
  return <div className="soft-bg min-h-screen"><Header view={view} setView={setView}/>{view==='menu'?<CustomerMenu onPlaceOrder={placeOrder} latestOrder={orders.find(o=>o.id===activeOrderId&&Number(o.id.split('-')[1])>=2048)}/>:view==='owner'?<OwnerDashboard orders={orders} setOrders={setOrders} revenue={revenue} onPromo={promo}/>:<Tracker order={activeOrder} onNext={updateStep}/>}<footer className="border-t border-slate-200/70 px-4 py-6 text-center text-[11px] text-slate-400"><span className="font-bold text-slate-500">SHARMA SWEETS & RESTAURANT</span> · QR Ordering & Management Prototype · © 2026</footer>{toast&&<div className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xl">✓ {toast}</div>}</div>
}
