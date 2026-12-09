import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, CircleHelp, ClipboardList, Heart, MapPin, Menu, MessageCircle, MessagesSquare, ShoppingCart, UserRound, X, Mail, Phone } from 'lucide-react'

const links = [
  ['Trang chủ', '#trang-chu'],
  ['Dịch vụ', '#dich-vu'],
  ['Cửa hàng', '#cua-hang'],
  ['Kiến thức', '#kien-thuc'],
]

export function Brand() {
  return <a href="#trang-chu" className="brand" aria-label="Pet Station — Trang chủ">
    <img src="/paw.svg" alt="" width="38" height="38" />
    <span className="brand-copy"><span>Pet <b>Station</b></span><small>Chăm sóc thú cưng toàn diện</small></span>
  </a>
}

export function Header({ cartCount, favoriteCount, open, account, onNavigate }) {
  const [menu, setMenu] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const languageRef = useRef(null)
  const [active, setActive] = useState(window.location.hash || '#trang-chu')
  useEffect(() => {
    const sync = () => { setActive(window.location.hash || '#trang-chu'); setMenu(false) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (!menu) return
    const nav = document.getElementById('menu-chinh')
    const toggle = document.getElementById('menu-toggle')
    nav.querySelector('a')?.focus({ preventScroll: true })
    const dismiss = event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [menu])
  useEffect(() => {
    if (!languageOpen) return
    const dismiss = event => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !languageRef.current?.contains(event.target))) setLanguageOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [languageOpen])
  const visit = hash => { setMenu(false); setActive(hash); onNavigate?.(hash) }
  const show = type => { setMenu(false); setLanguageOpen(false); open(type) }
  return <header>
    <a className="skip-link" href="#noi-dung" onClick={event => {
      event.preventDefault()
      document.getElementById('noi-dung')?.focus()
    }}>Đi đến nội dung</a>
    <div className="utility"><div className="container utility-inner">
      <span className="utility-title">Pet Station · TP. Hồ Chí Minh</span>
      <div className="utility-actions">
        <div className="language-picker" ref={languageRef}>
          <button className="language-trigger" aria-label="Ngôn ngữ: Tiếng Việt" aria-expanded={languageOpen} aria-controls="language-options" onClick={() => setLanguageOpen(!languageOpen)}><span className="language-flag flag-vn" aria-hidden="true">★</span><span>Tiếng Việt</span><ChevronDown size={14} /></button>
          {languageOpen && <div className="language-options" id="language-options">
            <button className="selected" aria-current="true" onClick={() => setLanguageOpen(false)}><span className="language-flag flag-vn" aria-hidden="true">★</span> Tiếng Việt</button>
            <button disabled><span className="language-flag flag-gb" aria-hidden="true" /> English <small>Sắp có</small></button>
            <button disabled><span className="language-flag flag-cn" aria-hidden="true">★</span> 中文 <small>Sắp có</small></button>
            <button disabled><span className="language-flag flag-jp" aria-hidden="true" /> 日本語 <small>Sắp có</small></button>
            <button disabled><span className="language-flag flag-kr" aria-hidden="true" /> 한국어 <small>Sắp có</small></button>
          </div>}
        </div>
        <div className="utility-divider" />
        <div className="account-actions">
          {account ? <button className="utility-action account-greeting" aria-label={(account.name || account.email) + '. Mở tài khoản'} onClick={() => show('account')}><UserRound size={20} /><span>{account.name || account.email}</span></button> : <div className="guest-actions"><UserRound size={20} /><div><button onClick={() => show('login')}>Đăng nhập</button><button onClick={() => show('register')}>Đăng ký</button></div></div>}
        </div>
        <button className="utility-action utility-orders" onClick={() => show('orders')}><ClipboardList size={20} /><span>Đơn hàng<br />đã đặt</span></button>
        <button className="utility-action utility-favorites" onClick={() => show('favorites')}><Heart size={22} /><span>Yêu thích</span>{favoriteCount > 0 && <span className="utility-count">{favoriteCount}</span>}</button>
        <button className="utility-action utility-cart" onClick={() => show('cart')}><ShoppingCart size={22} /><span>Giỏ hàng</span><span className="utility-count">{cartCount}</span></button>
        <button className="utility-action utility-help" onClick={() => show('help')}><CircleHelp size={17} /><span>Hỗ trợ</span></button>
      </div>
    </div></div>
    <div className="container main-nav">
      <Brand />
      <nav aria-label="Điều hướng chính" className={'nav-links' + (menu ? ' expanded' : '')} id="menu-chinh" onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); document.getElementById('menu-toggle')?.focus() } }}>
        {links.map(([name, hash]) => <a key={hash} href={hash} className={active === hash ? 'current' : ''} onClick={() => visit(hash)}>{name}</a>)}
        <a href="#ho-so-thu-cung" className={active === '#ho-so-thu-cung' ? 'current' : ''} onClick={() => visit('#ho-so-thu-cung')}>Hồ sơ thú cưng</a>
        <button className="mobile-nav-extra" onClick={() => show('orders')}>Đơn hàng đã đặt</button>
        <button className="mobile-nav-extra" onClick={() => show('favorites')}>Yêu thích</button>
        <button className="mobile-nav-extra" onClick={() => show('help')}>Hỗ trợ</button>
      </nav>
      <div className="header-controls"><div className="nav-actions">
        <button className="mobile-quick" aria-label={'Yêu thích, ' + favoriteCount + ' sản phẩm'} onClick={() => show('favorites')}><Heart /></button>
        <button className="bag-action mobile-quick" aria-label={'Giỏ hàng, ' + cartCount + ' sản phẩm'} onClick={() => show('cart')}><ShoppingCart />{cartCount > 0 && <span>{cartCount}</span>}</button>
        <button className="menu-toggle" id="menu-toggle" aria-label={menu ? 'Đóng menu' : 'Mở menu'} aria-controls="menu-chinh" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      </div>
    </div>
  </header>
}

export function ContactWidget() {
  const [expanded, setExpanded] = useState(false)
  const widget = useRef(null)
  const toggle = useRef(null)
  useEffect(() => {
    if (!expanded) return
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setExpanded(false)
        toggle.current?.focus()
      }
    }
    const onPointerDown = event => {
      if (!widget.current?.contains(event.target)) setExpanded(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [expanded])
  return <>
    {expanded && <button className="contact-backdrop" aria-label="Đóng menu liên hệ" onClick={() => setExpanded(false)} />}
    <div className="contact-widget" ref={widget}>
    <button ref={toggle} className="contact-toggle" aria-label={expanded ? 'Đóng liên hệ' : 'Mở liên hệ'} aria-controls="contact-menu" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      <img src="/images/account-welcome-small.webp" alt="" />
    </button>
    {expanded && <div className="contact-menu" id="contact-menu">
      <button className="contact-close" aria-label="Đóng menu liên hệ" onClick={() => { setExpanded(false); toggle.current?.focus() }}><X size={18} /></button>
      <a href="https://m.me/thanh.tu.659437" target="_blank" rel="noopener noreferrer">Messenger <span><MessageCircle size={19} /></span></a>
      <a href="https://zalo.me/0865059941" target="_blank" rel="noopener noreferrer">Chat trên Zalo <span><MessagesSquare size={19} /></span></a>
      <a href="tel:0865059941">Gọi điện <span><Phone size={19} /></span></a>
    </div>}
    </div>
  </>
}

export function ContactLinks() {
  return <>
    <a href="mailto:petstation@gmail.com"><Mail size={15} />petstation@gmail.com</a>
    <a href="tel:0865059941"><Phone size={15} />0865059941</a>
  </>
}

export function Footer({ open }) {
  return <footer><div className="container">
    <div className="footer-grid">
      <div><Brand /><p>Nền tảng chăm sóc thú cưng toàn diện.</p></div>
      <div><h3>Khám phá</h3>{links.slice(1).map(([name, hash]) => <a key={hash} href={hash}>{name}</a>)}</div>
      <div><h3>Hỗ trợ</h3><a href="#cau-hoi">Câu hỏi thường gặp</a><button onClick={() => open('policy')}>Chính sách đặt lịch</button><button onClick={() => open('profile')}>Hồ sơ thú cưng</button><button onClick={() => open('orders')}>Đơn hàng đã lưu</button></div>
      <div><h3>Liên hệ</h3><ContactLinks /><span><MapPin size={15} /> TP. Hồ Chí Minh</span></div>
    </div>
    <div className="footer-base"><span>© 2026 Pet Station</span><a href="#trang-chu">Về đầu trang <ArrowUpRight size={15} /></a></div>
  </div></footer>
}
