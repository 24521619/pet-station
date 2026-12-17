import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, CircleHelp, Facebook, Instagram, MapPin, Menu, MessageCircle, ShoppingBag, UserRound, X, Mail, Phone } from 'lucide-react'
import { HeaderSearch } from './HeaderSearch'
import { petSearchLabels, searchCatalog, searchScopes } from '../search'

const links = [
  ['Trang chủ', '#trang-chu'],
  ['Dịch vụ', '#dich-vu'],
  ['Cửa hàng', '#cua-hang'],
  ['Kiến thức', '#kien-thuc'],
]

const hotline = '0865059941'
const petMenus = Object.entries(petSearchLabels).map(([pet, label]) => ({
  pet,
  label,
  groups: Object.entries(searchScopes).map(([scope, name]) => ({
    name,
    items: searchCatalog('', pet).filter(item => item.scope === scope).slice(0, 4),
  })),
}))

export function Brand() {
  return <a href="#trang-chu" className="brand" aria-label="Pet Station — Trang chủ">
    <img src="/paw.svg" alt="" width="38" height="38" />
    <span className="brand-copy"><span>Pet <b>Station</b></span><small>Chăm sóc thú cưng toàn diện</small></span>
  </a>
}

export function Header({ cartCount, open, account, activeNavHash, onNavigate, onSearch }) {
  const [menu, setMenu] = useState(false)
  const [petMenu, setPetMenu] = useState('')
  const [languageOpen, setLanguageOpen] = useState(false)
  const languageRef = useRef(null)
  useEffect(() => {
    setMenu(false)
    setPetMenu('')
  }, [activeNavHash])
  useEffect(() => {
    if (!menu) return
    const nav = document.getElementById('menu-chinh')
    const toggle = document.getElementById('menu-toggle')
    nav.querySelector('.nav-pages a')?.focus({ preventScroll: true })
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
    if (!petMenu) return
    const dismiss = event => {
      if (!document.getElementById('nav-pet-' + petMenu)?.contains(event.target)) setPetMenu('')
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [petMenu])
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
  const visit = hash => { setMenu(false); setPetMenu(''); onNavigate?.(hash) }
  const show = type => { setMenu(false); open(type) }
  const navLink = ([name, hash]) => <a key={hash} href={hash}
    aria-current={activeNavHash === hash ? 'page' : undefined} onClick={() => visit(hash)}>
    <span>{name}</span>
  </a>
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
          <button className="language-trigger" aria-label="Chọn ngôn ngữ, hiện tại Tiếng Việt" aria-expanded={languageOpen} aria-controls="language-options" onClick={() => setLanguageOpen(!languageOpen)}><img className="flag" src="/flags/vn.svg" alt="" /><span>Tiếng Việt</span></button>
          {languageOpen && <div className="language-options" id="language-options">
            <button className="selected" onClick={() => setLanguageOpen(false)}><img className="flag" src="/flags/vn.svg" alt="" />Tiếng Việt</button>
            <span className="language-unavailable"><img className="flag" src="/flags/gb.png" alt="" />English</span>
            <span className="language-unavailable"><img className="flag" src="/flags/cn.png" alt="" />中文</span>
            <span className="language-unavailable"><img className="flag" src="/flags/jp.png" alt="" />日本語</span>
            <span className="language-unavailable"><img className="flag" src="/flags/kr.png" alt="" />한국어</span>
          </div>}
        </div>
        <button onClick={() => show('help')}><CircleHelp size={13} /> Hỗ trợ</button>
      </div>
    </div></div>
    <div className="container main-nav">
      <Brand />
      <HeaderSearch onSearch={onSearch} />
      <div className="header-controls"><div className="nav-actions">
        <button className="bag-action" aria-label={'Giỏ hàng, ' + cartCount + ' sản phẩm'} onClick={() => show('cart')}><span className="cart-icon"><ShoppingBag /><span className="cart-count">{cartCount}</span></span><span className="cart-label">Giỏ hàng</span></button>
        <button className="menu-toggle" id="menu-toggle" aria-label={menu ? 'Đóng menu' : 'Mở menu'} aria-controls="nav-pages" aria-expanded={menu} onClick={() => { setPetMenu(''); setMenu(!menu) }}>{menu ? <X /> : <Menu />}</button>
      </div>
      <div className="account-actions">
        {account ? <button className="account-register account-greeting" aria-label={(account.name || account.email) + '. Mở tài khoản'} onClick={() => show('account')}><UserRound size={16} /><span>{account.name || account.email}</span></button> : <>
          <button className="account-login" onClick={() => show('login')}>Đăng nhập</button>
          <button className="account-register" onClick={() => show('register')}>Đăng ký</button>
        </>}
      </div></div>
    </div>
    <nav aria-label="Điều hướng chính" className={'nav-links' + (menu ? ' expanded' : '')} id="menu-chinh" onKeyDown={event => {
      if (event.key !== 'Escape') return
      if (petMenu) {
        document.getElementById('pet-trigger-' + petMenu)?.focus()
        setPetMenu('')
      } else if (menu) {
        setMenu(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }}>
      <div className="container nav-menu">
        {navLink(links[0])}
        {petMenus.map(({ pet, label, groups }) => {
          const expanded = petMenu === pet
          const openPetResults = item => {
            document.getElementById('pet-trigger-' + pet)?.focus()
            setPetMenu('')
            onSearch(item ? { pet, scope: item.scope, query: item.name } : { pet })
          }
          return <div className="nav-pet" id={'nav-pet-' + pet} key={pet}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') { setMenu(false); setPetMenu(pet) }
            }}
            onPointerLeave={event => {
              if (event.pointerType === 'mouse' && !event.currentTarget.querySelector('.pet-panel')?.contains(document.activeElement)) {
                setPetMenu(current => current === pet ? '' : current)
              }
            }}>
            <button className="pet-trigger" id={'pet-trigger-' + pet} type="button" aria-expanded={expanded}
              aria-controls={'pet-panel-' + pet} onClick={() => { setMenu(false); setPetMenu(expanded ? '' : pet) }}>
              {label}<ChevronDown size={15} aria-hidden="true" />
            </button>
            {expanded && <div className="pet-panel" id={'pet-panel-' + pet}>
              <div className="container pet-panel-inner">
                {groups.map(group => <div className="pet-panel-group" key={group.name}>
                  <strong>{group.name}</strong>
                  <ul>{group.items.map(item => <li key={item.id}>
                    <button type="button" onClick={() => openPetResults(item)}>{item.name}</button>
                  </li>)}</ul>
                </div>)}
                <button className="pet-panel-all" type="button" onClick={() => openPetResults()}>Xem tất cả cho {label.toLocaleLowerCase('vi')} <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </div>}
          </div>
        })}
        <div className="nav-pages" id="nav-pages">
          {links.slice(1).map(navLink)}
          {navLink(['Hồ sơ thú cưng', '#ho-so-thu-cung'])}
        </div>
        <a className="nav-hotline" href={'tel:' + hotline} aria-label={'Gọi hotline ' + hotline}><Phone size={15} aria-hidden="true" /><span>Hotline</span><strong>{hotline}</strong></a>
      </div>
    </nav>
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
      <a className="contact-option contact-messenger" href="https://m.me/thanh.tu.659437" target="_blank" rel="noopener noreferrer" aria-label="Chat trên Messenger" data-label="Messenger"><svg viewBox="0 0 24 24" width="29" height="29" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.15 2 11.27c0 2.74 1.28 5.2 3.32 6.9V22l3.65-2c.96.27 1.98.42 3.03.42 5.52 0 10-4.16 10-9.28C22 6.15 17.52 2 12 2Zm1 12.56-2.55-2.72-5 2.72 5.54-5.88 2.6 2.72 4.95-2.72L13 14.56Z" /></svg></a>
    </div>}
  </div>
}

export function ContactLinks() {
  return <>
    <a href="mailto:petstation@gmail.com"><Mail size={15} />petstation@gmail.com</a>
    <a href={'tel:' + hotline}><Phone size={15} />{hotline}</a>
  </>
}

export function Footer({ open }) {
  return <footer><div className="container">
    <div className="footer-grid">
      <div><Brand /><p>Hệ sinh thái thông tin thú cưng theo con người, cơ sở, dịch vụ, sản phẩm và giải pháp.</p>
        <h4 className="social-heading">Theo dõi chúng tôi</h4>
        <div className="socials" aria-label="Mạng xã hội Pet Station">
          <a href="https://www.facebook.com/thanh.tu.659437" target="_blank" rel="noopener noreferrer" aria-label="Facebook Pet Station" title="Facebook"><Facebook size={19} /></a>
          <a href="https://www.instagram.com/15.thanhdwng/" target="_blank" rel="noopener noreferrer" aria-label="Instagram 15.thanhdwng" title="Instagram"><Instagram size={19} /></a>
          <a href="https://www.tiktok.com/@hiyoshi96" target="_blank" rel="noopener noreferrer" aria-label="TikTok hiyoshi96" title="TikTok"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M16.4 2h-3.2v12.7a2.9 2.9 0 1 1-2.5-2.9V8.6a6.1 6.1 0 1 0 5.7 6.1V8.3a8.1 8.1 0 0 0 4.3 1.2V6.3A4.7 4.7 0 0 1 16.4 2Z" /></svg></a>
        </div>
      </div>
      <div><h3>Khám phá</h3>{links.slice(1).map(([name, hash]) => <a key={hash} href={hash}>{name}</a>)}</div>
      <div><h3>Hỗ trợ</h3><a href="#cau-hoi">Câu hỏi thường gặp</a><button onClick={() => open('policy')}>Chính sách đặt lịch</button><button onClick={() => open('profile')}>Hồ sơ thú cưng</button><button onClick={() => open('orders')}>Đơn hàng đã lưu</button></div>
      <div><h3>Liên hệ</h3><ContactLinks /><span><MapPin size={15} /> TP. Hồ Chí Minh</span></div>
    </div>
    <div className="footer-base"><span>© 2026 Pet Station</span><a href="#trang-chu">Về đầu trang <ArrowUpRight size={15} /></a></div>
  </div></footer>
}
