import { useState } from 'react'
import {
  Menu, X, ShoppingBag, Search, Heart, ArrowRight, ArrowUpRight, Plus, Minus,
  Check, Mail, MapPin, Phone, Globe2, Truck, Leaf, ShieldCheck, Instagram
} from 'lucide-react'
import './App.css'

const img = (id: string, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`

type Product = { id: number; name: string; price: number; image: string; tag: string; material: string }

const categories = [
  { name: 'Living Room', caption: 'Considered comfort', image: 'photo-1600210492486-724fe5c67fb0', tab: 0 },
  { name: 'Bedroom', caption: 'Rest, reimagined', image: 'photo-1615874959474-d609969a20ed', tab: 1 },
  { name: 'Dining', caption: 'Gather beautifully', image: 'photo-1617806118233-18e1de247200', tab: 2 },
  { name: 'Textiles', caption: 'Soft by nature', image: 'photo-1594026112284-02bb6f3352fe', tab: 3 },
]

const productTabs: { label: string; items: Product[] }[] = [
  {
    label: 'Living',
    items: [
      { id: 1, name: 'Aveline Lounge Sofa', price: 1280, image: 'photo-1555041469-a586c61ea9bc', tag: 'Bestseller', material: 'Velvet · Solid oak legs' },
      { id: 2, name: 'Milo Dining Chair', price: 245, image: 'photo-1567538096630-e0c55bd6374c', tag: 'New', material: 'Upholstered · Ash frame' },
      { id: 3, name: 'Cove Accent Chair', price: 490, image: 'photo-1598300042247-d088f8ab3a91', tag: '', material: 'Bouclé · Walnut base' },
      { id: 4, name: 'Nord Stool', price: 165, image: 'photo-1503602642458-232111445657', tag: '', material: 'Solid birch · Natural' },
    ],
  },
  {
    label: 'Bedroom',
    items: [
      { id: 5, name: 'Soma Platform Bed', price: 980, image: 'photo-1631049307264-da0ec9d70304', tag: 'Bestseller', material: 'Oak veneer · Linen' },
      { id: 6, name: 'Linen Duvet Set', price: 185, image: 'photo-1505693416388-ac5ce068fe85', tag: 'New', material: '100% French flax' },
      { id: 7, name: 'Quilted Throw', price: 120, image: 'photo-1540518614846-7eded433c457', tag: '', material: 'Cotton · Hand-quilted' },
      { id: 8, name: 'Bedside Companion', price: 210, image: 'photo-1522771739844-6a9f6d5f14af', tag: '', material: 'Oak · Open shelf' },
    ],
  },
  {
    label: 'Dining',
    items: [
      { id: 9, name: 'Terra Dining Table', price: 1150, image: 'photo-1538688423619-a81d3f23454b', tag: 'Bestseller', material: 'Solid oak · Seats 6' },
      { id: 10, name: 'Gather Sideboard', price: 860, image: 'photo-1615529182904-14819c35db37', tag: '', material: 'Walnut · Soft-close' },
      { id: 11, name: 'Dining Nook Set', price: 720, image: 'photo-1600607687920-4e2a09cf159d', tag: 'New', material: 'Upholstered · Oak' },
      { id: 12, name: 'Decorative Vase Set', price: 95, image: 'photo-1618220179428-22790b461013', tag: '', material: 'Ceramic · Set of 3' },
    ],
  },
  {
    label: 'Textiles',
    items: [
      { id: 13, name: 'Balcony Lounge Set', price: 540, image: 'photo-1616593969747-4797dc75033e', tag: 'New', material: 'Weatherproof · Cushions included' },
      { id: 14, name: 'Cloud Feather Pillow', price: 75, image: 'photo-1584100936595-c0654b55a2e2', tag: 'Bestseller', material: 'Feather fill · Cotton cover' },
      { id: 15, name: 'Heritage Woven Rug', price: 320, image: 'photo-1600166898405-da9535204843', tag: '', material: 'Hand-knotted · Wool blend' },
      { id: 16, name: 'Rattan Daybed', price: 690, image: 'photo-1583845112203-29329902332e', tag: '', material: 'Natural rattan · Linen cushion' },
    ],
  },
]

const lookbook = [
  'photo-1600566753190-17f0baa2a6c3',
  'photo-1600585154340-be6161a56a0c',
  'photo-1600607687939-ce8a6c25118c',
  'photo-1618221195710-dd6b41faaea6',
]

const navLinks = ['Collections', 'Our Story', 'Journal', 'Wholesale', 'Contact']

const contact = {
  company: 'HONG KONG FLUMEN LIMITED',
  person: 'CAO YUN',
  email: 'info@flumen.info',
  phone: '53294875',
  address: 'Room 17D, 15/F, Vanta Industrial Centre, 21-33 Tai Lin Pai Road, Kwai Chung, New Territories, Hong Kong',
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [quickView, setQuickView] = useState<Product | null>(null)
  const [cart, setCart] = useState<Product[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [inquirySent, setInquirySent] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const addToCart = (p: Product) => {
    setCart((prev) => [...prev, p])
    setQuickView(null)
    setCartOpen(true)
  }
  const toggleFav = (id: number) => setFavorites((prev) => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div id="top" className="min-h-screen bg-cream text-ink">
      {/* Announcement */}
      <div className="bg-olive text-[#f6f2ea] text-center py-2.5 text-[10px] tracking-wide2">
        COMPLIMENTARY SHIPPING ON ORDERS OVER $500 &nbsp;·&nbsp; WORLDWIDE DELIVERY
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-ink/10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-[74px] flex items-center justify-between">
          <button className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21} strokeWidth={1.5} /></button>
          <a href="#top" className="font-display text-2xl md:text-[28px] tracking-[0.22em] whitespace-nowrap">FLUMEN LIMITED</a>
          <nav className="hidden lg:flex items-center gap-9">
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} className="text-[11px] tracking-wide2 uppercase text-ink/70 hover:text-clay transition">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4 md:gap-5">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="hidden sm:block hover:text-clay"><Search size={19} strokeWidth={1.5} /></button>
            <button onClick={() => setCartOpen(true)} aria-label="Cart" className="relative hover:text-clay">
              <ShoppingBag size={19} strokeWidth={1.5} />
              {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-clay text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">{cart.length}</span>}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="border-t border-ink/10 px-5 md:px-10 py-4">
            <input autoFocus placeholder="Search the collection..." className="w-full max-w-xl bg-transparent border-b border-ink/30 pb-2 text-sm outline-none placeholder:text-ink/40" />
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-cream">
          <div className="flex items-center justify-between px-5 h-[74px] border-b border-ink/10">
            <span className="font-display text-xl tracking-[0.2em]">FLUMEN LIMITED</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close"><X size={22} strokeWidth={1.5} /></button>
          </div>
          <nav className="flex flex-col px-5 pt-10 gap-7">
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} onClick={() => setMenuOpen(false)} className="font-display text-3xl tracking-wide">{l}</a>
            ))}
          </nav>
          <div className="absolute bottom-8 left-5 text-xs text-ink/50 tracking-wide2">{contact.email}</div>
        </div>
      )}

      {/* Hero */}
      <section className="relative h-[78vh] min-h-[560px] max-h-[860px] overflow-hidden">
        <img src={img('photo-1616486338812-3dadae4b4ace', 2000)} alt="Warm living room interior" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-ink/10 to-transparent" />
        <div className="relative h-full max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
          <p className="text-[#f6f2ea]/85 text-[10px] tracking-[0.35em] mb-5">HOME & LIVING · EST. 2012</p>
          <h1 className="font-display text-[#f6f2ea] text-[clamp(3rem,8vw,7.5rem)] leading-[0.96] max-w-4xl">
            The art of living,<br /><em className="font-normal">slowly.</em>
          </h1>
          <p className="mt-6 max-w-md text-[#f6f2ea]/80 text-sm leading-7">Thoughtfully made furniture and textiles for spaces that feel like home. Natural materials, honest craft, quiet beauty.</p>
          <a href="#collections" className="mt-9 inline-flex items-center gap-3 w-fit bg-[#f6f2ea] text-ink px-8 py-4 text-[11px] tracking-wide2 uppercase hover:bg-clay hover:text-white transition">
            Explore Collections <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* Values strip */}
      <section className="border-y border-ink/10 bg-[#f0eade]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Leaf, t: 'Natural Materials', s: 'S sustainably sourced' },
            { icon: ShieldCheck, t: 'Handcrafted', s: 'Made to last generations' },
            { icon: Truck, t: 'Global Shipping', s: 'Delivered worldwide' },
            { icon: Globe2, t: 'OEM & ODM', s: 'Flexible wholesale' },
          ].map(({ icon: Icon, t, s }) => (
            <div key={t} className="flex items-center gap-3">
              <Icon size={22} strokeWidth={1.3} className="text-clay shrink-0" />
              <div><p className="text-xs tracking-wide uppercase">{t}</p><p className="text-[10px] text-ink/50 mt-0.5">{s.replace('S ', '')}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="collections" className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-clay uppercase mb-3">The Collections</p>
            <h2 className="font-display text-4xl md:text-5xl">Spaces, considered</h2>
          </div>
          <a href="#products" className="hidden md:flex items-center gap-2 text-[11px] tracking-wide2 uppercase border-b border-ink/40 pb-1 hover:text-clay hover:border-clay transition">View all <ArrowUpRight size={14} /></a>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {categories.map((c, i) => (
            <button onClick={() => { setActiveTab(c.tab); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }} key={c.name} className="group relative aspect-[3/4] overflow-hidden bg-sand text-left w-full">
              <img src={img(c.image, 800)} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-[#f6f2ea]">
                <p className="text-[9px] tracking-[0.25em] opacity-70 mb-1">0{i + 1}</p>
                <h3 className="font-display text-2xl md:text-3xl">{c.name}</h3>
                <p className="text-[10px] opacity-80 mt-1">{c.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-[#f0eade] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[10px] tracking-[0.3em] text-clay uppercase mb-3">Signature Pieces</p>
              <h2 className="font-display text-4xl md:text-5xl">Made for living</h2>
            </div>
            <div className="flex gap-7 border-b border-ink/20 overflow-x-auto scrollbar-hide">
              {productTabs.map((tab, i) => (
                <button key={tab.label} onClick={() => setActiveTab(i)} className={`pb-3 text-[11px] tracking-wide2 uppercase whitespace-nowrap transition ${activeTab === i ? 'text-clay border-b-2 border-clay -mb-px' : 'text-ink/50 hover:text-ink'}`}>{tab.label}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {productTabs[activeTab].items.map((p) => (
              <div key={p.id} className="group">
                <div className="relative aspect-[4/5] bg-cream overflow-hidden">
                  <img src={img(p.image, 800)} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  {p.tag && <span className="absolute top-3 left-3 bg-cream text-ink text-[9px] tracking-wide2 uppercase px-2.5 py-1">{p.tag}</span>}
                  <button onClick={() => toggleFav(p.id)} aria-label="Favorite" className="absolute top-3 right-3 w-8 h-8 bg-cream/90 rounded-full flex items-center justify-center hover:bg-white transition">
                    <Heart size={14} strokeWidth={1.5} className={favorites.includes(p.id) ? 'fill-clay text-clay' : 'text-ink'} />
                  </button>
                  <button onClick={() => setQuickView(p)} className="absolute inset-x-3 bottom-3 bg-ink/90 text-[#f6f2ea] py-3 text-[10px] tracking-wide2 uppercase opacity-0 group-hover:opacity-100 transition">Quick View</button>
                </div>
                <div className="pt-4 flex items-start justify-between gap-2">
                  <div><h3 className="font-display text-xl leading-tight">{p.name}</h3><p className="text-[10px] text-ink/50 mt-1">{p.material}</p></div>
                  <span className="text-sm whitespace-nowrap">${p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section id="journal" className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-3">
            {lookbook.map((src, i) => (
              <div key={src} className={i === 0 || i === 3 ? 'aspect-[3/4]' : 'aspect-[3/4] mt-10'}>
                <img src={img(src, 700)} alt="Interior lookbook" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="md:pl-8">
            <p className="text-[10px] tracking-[0.3em] text-clay uppercase mb-4">The Lookbook</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">Rooms that tell<br /><em>your story</em></h2>
            <p className="mt-7 text-sm leading-7 text-ink/65 max-w-md">We believe a home is collected, not decorated. Each piece in our collection is designed to sit comfortably beside the things you already love — warm woods, soft linens, and objects with a history.</p>
            <div className="mt-9 grid grid-cols-2 gap-6 max-w-md">
              <div><p className="font-display text-4xl text-clay">120+</p><p className="text-[10px] tracking-wide2 uppercase text-ink/50 mt-1">Retail partners</p></div>
              <div><p className="font-display text-4xl text-clay">38</p><p className="text-[10px] tracking-wide2 uppercase text-ink/50 mt-1">Countries served</p></div>
            </div>
            <a href="#wholesale" className="mt-10 inline-flex items-center gap-3 border-b border-ink pb-2 text-[11px] tracking-wide2 uppercase hover:text-clay hover:border-clay transition">Work with us <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="our-story" className="bg-olive text-[#f6f2ea] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20"><img src={img('photo-1583847268964-b28dc8f51f92', 1800)} alt="" className="w-full h-full object-cover" /></div>
        <div className="relative max-w-[1440px] mx-auto px-5 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#f6f2ea]/60 uppercase mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">Honest craft,<br />quiet beauty.</h2>
          </div>
          <div className="space-y-6 text-sm leading-7 text-[#f6f2ea]/80">
            <p>FLUMEN LIMITED began in 2012 with a simple idea: make furniture and textiles that feel good to live with, and keep them honest in material and make.</p>
            <p>We work directly with skilled workshops across Asia and Europe, using solid woods, natural fibres, and low-impact finishes. No shortcuts, no disposable trends — just pieces made to be kept.</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-5 text-[10px] tracking-wide2 uppercase text-[#f6f2ea]/60">
              <span>FSC® Certified Wood</span><span>OEKO-TEX® Textiles</span><span>Low-VOC Finishes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale inquiry */}
      <section id="wholesale" className="max-w-[1440px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-clay uppercase mb-4">Wholesale & Partnerships</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">Let's build something<br /><em>together</em></h2>
            <p className="mt-6 text-sm leading-7 text-ink/60 max-w-md">We work with retailers, interior designers, and hospitality groups worldwide. Tell us about your project and our team will respond within two business days.</p>
            <div className="mt-10 space-y-4 text-sm">
              <p className="flex items-start gap-3"><Mail size={15} className="text-clay mt-1 shrink-0" strokeWidth={1.4} /> <a href={`mailto:${contact.email}`} className="hover:text-clay">{contact.email}</a></p>
              <p className="flex items-start gap-3"><Phone size={15} className="text-clay mt-1 shrink-0" strokeWidth={1.4} /> {contact.phone}</p>
              <p className="flex items-start gap-3"><MapPin size={15} className="text-clay mt-1 shrink-0" strokeWidth={1.4} /> {contact.address}</p>
            </div>
          </div>
          <div className="bg-white p-8 md:p-10 border border-ink/10">
            {inquirySent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 rounded-full bg-olive text-white flex items-center justify-center mb-5"><Check size={24} strokeWidth={1.5} /></div>
                <h3 className="font-display text-3xl">Thank you</h3>
                <p className="mt-3 text-sm text-ink/60 max-w-xs">Your inquiry has been received. We'll be in touch within two business days.</p>
                <button onClick={() => setInquirySent(false)} className="mt-7 text-[10px] tracking-wide2 uppercase border-b border-ink pb-1">Send another</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setInquirySent(true) }} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Full Name *</span><input required className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay" /></label>
                  <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Company</span><input className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay" /></label>
                </div>
                <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Email *</span><input required type="email" className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay" /></label>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Business Type</span><select className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay"><option>Retailer</option><option>Distributor</option><option>Interior Designer</option><option>Hospitality</option><option>Other</option></select></label>
                  <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Target Market</span><input className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay" /></label>
                </div>
                <label className="block"><span className="text-[10px] tracking-wide2 uppercase text-ink/55">Message</span><textarea rows={4} className="w-full mt-2 bg-transparent border-b border-ink/25 pb-2 text-sm outline-none focus:border-clay resize-none" /></label>
                <button type="submit" className="w-full bg-ink text-[#f6f2ea] py-4 text-[10px] tracking-wide2 uppercase hover:bg-clay transition flex items-center justify-center gap-3">Send Inquiry <ArrowRight size={15} /></button>
                <p className="text-[10px] text-ink/40 text-center">By submitting, you agree to our privacy policy.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-sand">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 md:py-20 text-center">
          <p className="text-[10px] tracking-[0.3em] text-clay uppercase mb-4">The Journal</p>
          <h2 className="font-display text-3xl md:text-5xl">Stories for slower living</h2>
          <p className="mt-4 text-sm text-ink/55">New collections, styling notes, and occasional letters from our studio.</p>
          {subscribed ? (
            <p className="mt-8 inline-flex items-center gap-2 text-olive text-sm"><Check size={17} /> You're on the list. Welcome home.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }} className="mt-8 flex max-w-md mx-auto border-b border-ink/40 focus-within:border-clay">
              <input required type="email" placeholder="Your email address" className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-ink/40" />
              <button type="submit" className="text-[10px] tracking-wide2 uppercase px-4 hover:text-clay">Subscribe</button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-ink text-[#f6f2ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-16 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1.5fr_1fr_1fr_1fr] pb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#c99a7f] mb-5">Get in Touch</p>
              <div className="space-y-3 text-[11px] leading-5 text-[#f6f2ea]/65">
                <p><strong className="text-[#f6f2ea] font-semibold">Company:</strong> {contact.company}</p>
                <p><strong className="text-[#f6f2ea] font-semibold">Contact:</strong> {contact.person}</p>
                <p><strong className="text-[#f6f2ea] font-semibold">Email:</strong> <a href={`mailto:${contact.email}`} className="hover:text-white underline underline-offset-2">{contact.email}</a></p>
                <p><strong className="text-[#f6f2ea] font-semibold">Phone:</strong> {contact.phone}</p>
                <p><strong className="text-[#f6f2ea] font-semibold">Address:</strong> {contact.address}</p>
              </div>
            </div>
            <div>
              <p className="font-display text-3xl tracking-[0.2em]">FLUMEN LIMITED</p>
              <p className="mt-5 max-w-xs text-xs leading-6 text-[#f6f2ea]/45">Thoughtfully made furniture and textiles for the way you live. Designed with care, made to be kept.</p>
              <p className="mt-6 text-[10px] text-[#f6f2ea]/40">A {contact.company} company</p>
              <div className="mt-5 flex gap-4"><Instagram size={16} strokeWidth={1.4} className="text-[#f6f2ea]/50" /><Globe2 size={16} strokeWidth={1.4} className="text-[#f6f2ea]/50" /></div>
            </div>
            {[
              { title: 'Shop', links: ['Living Room', 'Bedroom', 'Dining', 'Textiles', 'New Arrivals'] },
              { title: 'Company', links: ['Our Story', 'Craft & Materials', 'Sustainability', 'Journal', 'Careers'] },
              { title: 'Support', links: ['Wholesale', 'Shipping & Returns', 'Care Guide', 'FAQs', 'Contact Us'] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#c99a7f] mb-5">{col.title}</p>
                <ul className="space-y-3">{col.links.map(link => <li key={link}><a href="#top" className="text-xs text-[#f6f2ea]/45 transition hover:text-white">{link}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="border-t border-[#f6f2ea]/10 py-6 flex flex-col md:flex-row justify-between gap-3 text-[10px] text-[#f6f2ea]/40 tracking-wide">
            <span>© 2026 {contact.company}. All rights reserved.</span>
            <span className="flex items-center gap-4"><Globe2 size={12} /> English / USD <span className="hidden sm:inline">·</span> <span className="hidden sm:inline">Privacy · Terms</span></span>
          </div>
        </div>
      </footer>

      {/* Quick view modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 bg-ink/70 flex items-center justify-center p-4" onClick={() => setQuickView(null)}>
          <div className="bg-cream max-w-4xl w-full grid md:grid-cols-2" onClick={e => e.stopPropagation()}>
            <div className="aspect-square md:aspect-auto"><img src={img(quickView.image, 1000)} alt={quickView.name} className="w-full h-full object-cover" /></div>
            <div className="p-8 md:p-12 flex flex-col">
              <button onClick={() => setQuickView(null)} className="self-end hover:text-clay" aria-label="Close"><X size={20} strokeWidth={1.4} /></button>
              {quickView.tag && <p className="text-[10px] tracking-wide2 uppercase text-clay mt-2">{quickView.tag}</p>}
              <h3 className="font-display text-4xl mt-3">{quickView.name}</h3>
              <p className="text-xl mt-4">${quickView.price}</p>
              <p className="text-sm text-ink/60 leading-7 mt-5">{quickView.material}. Crafted with natural materials and finished by hand. Available for wholesale with flexible MOQ and custom options.</p>
              <ul className="mt-6 space-y-2 text-xs text-ink/60">
                <li className="flex items-center gap-2"><Check size={13} className="text-olive" /> Premium natural materials</li>
                <li className="flex items-center gap-2"><Check size={13} className="text-olive" /> OEM / ODM available</li>
                <li className="flex items-center gap-2"><Check size={13} className="text-olive" /> Worldwide shipping</li>
              </ul>
              <button onClick={() => addToCart(quickView)} className="mt-auto pt-8 bg-ink text-cream py-4 text-[10px] tracking-wide2 uppercase hover:bg-clay transition">Add to Cart</button>
            </div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50" onClick={() => setCartOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-cream flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 h-[74px] border-b border-ink/10">
              <h3 className="font-display text-2xl">Your Bag ({cart.length})</h3>
              <button onClick={() => setCartOpen(false)} aria-label="Close"><X size={20} strokeWidth={1.4} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={34} strokeWidth={1.2} className="text-ink/30" />
                  <p className="mt-4 text-sm text-ink/50">Your bag is empty</p>
                  <button onClick={() => setCartOpen(false)} className="mt-5 text-[10px] tracking-wide2 uppercase border-b border-ink pb-1">Continue browsing</button>
                </div>
              ) : cart.map((p, i) => (
                <div key={i} className="flex gap-4 border-b border-ink/10 pb-5">
                  <img src={img(p.image, 200)} alt={p.name} className="w-20 h-24 object-cover" />
                  <div className="flex-1">
                    <h4 className="font-display text-xl leading-tight">{p.name}</h4>
                    <p className="text-xs text-ink/50 mt-1">${p.price}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <button className="w-6 h-6 border border-ink/25 flex items-center justify-center"><Minus size={11} /></button>
                      <span className="text-xs">1</span>
                      <button className="w-6 h-6 border border-ink/25 flex items-center justify-center"><Plus size={11} /></button>
                      <button onClick={() => setCart(cart.filter((_, idx) => idx !== i))} className="ml-auto text-[10px] text-ink/45 hover:text-clay uppercase">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-ink/10 p-6">
                <div className="flex justify-between text-sm mb-5"><span>Subtotal</span><span className="font-display text-xl">${total}</span></div>
                <button onClick={() => { setCart([]); setCartOpen(false) }} className="w-full bg-ink text-cream py-4 text-[10px] tracking-wide2 uppercase hover:bg-clay transition">Request Wholesale Quote</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
