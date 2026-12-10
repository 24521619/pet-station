import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CircleHelp, MapPin, Menu, MessageCircle, ShoppingBag, UserRound, X, Mail, Phone } from 'lucide-react'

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

export function Header({ cartCount, open, account, onNavigate }) {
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
  const show = type => { setMenu(false); open(type) }
  return <header>
    <a className="skip-link" href="#noi-dung" onClick={event => {
      event.preventDefault()
      document.getElementById('noi-dung')?.focus()
    }}>Đi đến nội dung</a>
    <div className="utility"><div className="container flex items-center justify-between">
      <span>Pet Station · TP. Hồ Chí Minh</span>
      <div className="utility-links">
        <span><MapPin size={13} /> TP. Hồ Chí Minh</span><i />
        <div className="language-switcher" ref={languageRef}>
          <button className="language-trigger" aria-label="Chọn ngôn ngữ, hiện tại Tiếng Việt" aria-expanded={languageOpen} aria-controls="language-options" onClick={() => setLanguageOpen(!languageOpen)}><span className="flag flag-vn" aria-hidden="true">★</span><span>Tiếng Việt</span></button>
          {languageOpen && <div className="language-options" id="language-options">
            <button className="selected" onClick={() => setLanguageOpen(false)}><span className="flag flag-vn" aria-hidden="true">★</span>Tiếng Việt</button>
            <span className="language-unavailable"><span className="flag flag-gb" aria-hidden="true" />English<small>Sắp có</small></span>
            <span className="language-unavailable"><span className="flag flag-cn" aria-hidden="true">★</span>中文<small>Sắp có</small></span>
            <span className="language-unavailable"><span className="flag flag-jp" aria-hidden="true" />日本語<small>Sắp có</small></span>
            <span className="language-unavailable"><span className="flag flag-kr" aria-hidden="true" />한국어<small>Sắp có</small></span>
          </div>}
        </div>
        <button onClick={() => show('help')}><CircleHelp size={13} /> Hỗ trợ</button>
      </div>
    </div></div>
    <div className="container main-nav">
      <Brand />
      <nav aria-label="Điều hướng chính" className={'nav-links' + (menu ? ' expanded' : '')} id="menu-chinh" onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); document.getElementById('menu-toggle')?.focus() } }}>
        {links.map(([name, hash]) => <a key={hash} href={hash} className={active === hash ? 'current' : ''} onClick={() => visit(hash)}>{name}</a>)}
        <a href="#ho-so-thu-cung" className={active === '#ho-so-thu-cung' ? 'current' : ''} onClick={() => visit('#ho-so-thu-cung')}>Hồ sơ thú cưng</a>
      </nav>
      <div className="header-controls"><div className="nav-actions">
        <button className="bag-action" aria-label={'Giỏ hàng, ' + cartCount + ' sản phẩm'} onClick={() => show('cart')}><span className="cart-icon"><ShoppingBag /><span className="cart-count">{cartCount}</span></span><span className="cart-label">Giỏ hàng</span></button>
        <button className="menu-toggle" id="menu-toggle" aria-label={menu ? 'Đóng menu' : 'Mở menu'} aria-controls="menu-chinh" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      <div className="account-actions">
        {account ? <button className="account-register account-greeting" aria-label={(account.name || account.email) + '. Mở tài khoản'} onClick={() => show('account')}><UserRound size={16} /><span>{account.name || account.email}</span></button> : <>
          <button className="account-login" onClick={() => show('login')}>Đăng nhập</button>
          <button className="account-register" onClick={() => show('register')}>Đăng ký</button>
        </>}
      </div></div>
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
  return <div className="contact-widget" ref={widget}>
    <button ref={toggle} className={'contact-toggle' + (expanded ? ' expanded' : '')} aria-label={expanded ? 'Đóng liên hệ' : 'Mở liên hệ'} aria-controls="contact-menu" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {expanded ? <X size={27} /> : <><MessageCircle size={22} /><span>Liên hệ</span></>}
    </button>
    {expanded && <div className="contact-menu" id="contact-menu">
      <a className="contact-option contact-phone" href="tel:0865059941" aria-label="Gọi 0865059941" data-label="Gọi điện"><Phone size={26} fill="currentColor" /></a>
      <a className="contact-option contact-zalo" href="https://zalo.me/0865059941" target="_blank" rel="noopener noreferrer" aria-label="Chat trên Zalo" data-label="Zalo"><span>Zalo</span></a>
      <a className="contact-option contact-messenger" href="https://m.me/thanh.tu.659437" target="_blank" rel="noopener noreferrer" aria-label="Chat trên Messenger" data-label="Messenger"><MessageCircle size={27} /></a>
    </div>}
  </div>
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
