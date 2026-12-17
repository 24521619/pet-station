import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarCheck, Check, ChevronDown, Heart, HeartHandshake, Quote, ReceiptText, RotateCcw, X } from 'lucide-react'
import { ContactWidget, Footer, Header } from './components/Layout'
import { Categories, emptyFilter, ProductCard, SectionTitle, ServiceCard } from './components/Catalog'
import { Dialogs, Profile } from './components/Dialogs'
import { currentAccount, readAccount, saveSession } from './localAccount'
import { AccountForm, accountRoutes } from './components/AccountForm'
import { matchesArea } from './areas'
import { articles, categoryName, matchesPrice, priceRanges, photo, products, services, stories } from './data'

// Changing ownership in one write keeps existing bookings, orders and cart together.
const ownersKey = 'pet-station.activity-owners'
function activityScope(account) {
  try {
    const owners = JSON.parse(localStorage.getItem(ownersKey)) || {}
    return account ? owners[account.id] ?? account.id + '.' : owners.guest ?? ''
  } catch { return account ? account.id + '.' : '' }
}
function useSaved(key, initial, account, scope) {
  const storageKey = 'pet-station.v1.' + scope + key
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { if (activityScope(account) !== scope) return; localStorage.setItem(storageKey, JSON.stringify(value)) } catch { /* Current-session interactions still work when browser storage is unavailable. */ }
  }, [storageKey, value, scope, account])
  return [value, setValue]
}

function jump(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
}

const benefits = [
  [ReceiptText, 'Giá cả minh bạch', 'Xem ngay mức giá trước khi chọn.'],
  [BadgeCheck, 'Cơ sở đáng tin cậy', 'Dễ tìm thông tin nơi chăm sóc bé.'],
  [CalendarCheck, 'Đặt lịch thuận tiện', 'Chủ động chọn ngày và khung giờ.'],
  [HeartHandshake, 'Chăm sóc gần gũi', 'Tôn trọng thói quen của từng bé.'],
]

const newProductIds = ['harness', 'scratcher', 'shampoo', 'plush-toy']
const suggestedServiceIds = ['exam', 'spa-q1', 'spa-tanbinh']
const newProducts = products.filter(product => newProductIds.includes(product.id))
const suggestedServices = services.filter(service => suggestedServiceIds.includes(service.id))

const questions = [
  ['Tôi có thể tìm dịch vụ gần nhà như thế nào?', 'Nhập nhu cầu của bé vào thanh tìm kiếm ở đầu trang. Trong danh sách kết quả, chọn danh mục Dịch vụ rồi lọc theo khu vực để xem giá, thời lượng và cơ sở trước khi đặt lịch.'],
  ['Tôi xem hoặc hủy lịch hẹn ở đâu?', 'Mở Hồ sơ thú cưng trên thanh điều hướng. Trong Lịch hẹn đã lưu, chọn lịch cần hủy rồi xác nhận. Lịch trong bản trải nghiệm được lưu trên trình duyệt của bạn.'],
  ['Nếu quên mật khẩu thì sao?', 'Chọn Đăng nhập, sau đó chọn Quên mật khẩu. Nhập email và mã khôi phục đã lưu để đặt mật khẩu mới. Nếu vẫn đăng nhập được, bạn có thể cấp lại mã trong mục Tài khoản.'],
]

export default function App() {
  const [account, setAccount] = useState(readAccount)
  useEffect(() => {
    if (!account) return
    let active = true
    async function verify() {
      try {
        const valid = await currentAccount(account)
        if (active && !valid) changeAccount(null)
      } catch { /* A temporarily unavailable database can be retried when the tab regains focus. */ }
    }
    verify()
    window.addEventListener('focus', verify)
    return () => { active = false; window.removeEventListener('focus', verify) }
  }, [account])
  function changeAccount(next) {
    saveSession(next)
    setAccount(next)
  }
  const [, refreshScope] = useState(0)
  useEffect(() => {
    const sync = event => { if (event.key === ownersKey) refreshScope(n => n + 1) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  const scope = activityScope(account)
  return <PetStation key={(account?.id || 'guest') + ':' + scope} scope={scope} account={account} changeAccount={changeAccount} />
}

function PetStation({ account, changeAccount, scope }) {
  const [hash, setHash] = useState(window.location.hash)
  const sectionPage = ({ '#dich-vu': 'services', '#cua-hang': 'shop', '#kien-thuc': 'knowledge', '#ho-so-thu-cung': 'pets' })[hash]
  const route = Object.keys(accountRoutes).find(key => accountRoutes[key] === hash)
  const privateRoute = route === 'details' || route === 'recovery'
  const page = route && !account && privateRoute ? 'login' : route && account && !privateRoute ? 'details' : route
  const activeNavHash = page ? null : sectionPage ? hash : '#trang-chu'
  useEffect(() => {
    if (page && route !== page) window.location.replace(accountRoutes[page])
  }, [page, route])
  useEffect(() => {
    function navigate() {
      setHash(window.location.hash)
      setModal(window.location.hash === '#goc-cua-ban' ? { type: 'account' } : null)
    }
    window.addEventListener('hashchange', navigate)
    const syncHistory = () => setHash(window.location.hash)
    window.addEventListener('popstate', syncHistory)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('popstate', syncHistory)
    }
  }, [])
  useEffect(() => {
    if (page || sectionPage) window.scrollTo({ top: 0, behavior: 'instant' })
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    document.title = (page ? ({ login: 'Đăng nhập', register: 'Đăng ký', reset: 'Quên mật khẩu', details: 'Thông tin tài khoản', recovery: 'Mã khôi phục' })[page] : ({ services: 'Dịch vụ', shop: 'Cửa hàng', knowledge: 'Kiến thức', pets: 'Hồ sơ thú cưng' })[sectionPage] || 'Chăm sóc thú cưng toàn diện') + ' · Pet Station'
  }, [hash, page, sectionPage])
  const [modal, setModal] = useState(() => window.location.hash === '#goc-cua-ban' ? { type: 'account' } : null)
  const [filter, setFilter] = useState(emptyFilter)
  const [cart, setCart] = useSaved('cart', {}, account, scope)
  const [favorites, setFavorites] = useSaved('favorites', [], account, scope)
  const [profile, setProfile] = useSaved('profile', [], account, scope)
  const [bookings, setBookings] = useSaved('bookings', [], account, scope)
  const [orders, setOrders] = useSaved('orders', [], account, scope)
  const [toast, setToast] = useState(null)
  const timer = useRef()
  const historyOwner = account?.id || 'guest'
  useEffect(() => {
    const restore = () => {
      const state = window.history.state
      setModal(state?.owner === historyOwner ? state.petDialog : window.location.hash === '#goc-cua-ban' ? { type: 'account' } : null)
    }
    if (window.history.state?.owner === historyOwner) restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [historyOwner])

  function startSearch(search) {
    const next = { type: 'search', search }
    window.history.pushState({ owner: historyOwner, petDialog: next }, '')
    setModal(next)
  }
  function selectResult(item, snapshot) {
    const list = { ...modal, snapshot }
    window.history.replaceState({ owner: historyOwner, petDialog: list }, '')
    const next = { type: item.scope, id: item.id, returnCount: snapshot.count }
    window.history.pushState({ owner: historyOwner, petDialog: next }, '')
    setModal(next)
  }
  function open(type, id) {
    if (type === 'search') return startSearch(null)
    if (window.history.state?.petDialog && !accountRoutes[type]) {
      const next = { type, id, returnCount: modal?.returnCount }
      window.history.replaceState({ owner: historyOwner, petDialog: next }, '')
      setModal(next)
      return
    }
    if (accountRoutes[type]) { setModal(null); window.location.hash = accountRoutes[type] }
    else setModal({ type, id })
  }
  const close = () => window.history.state?.petDialog ? window.history.back() : setModal(null)
  const visit = id => {
    close()
    if (['dich-vu', 'cua-hang', 'kien-thuc', 'ho-so-thu-cung'].includes(id) || page) window.location.hash = id
    requestAnimationFrame(() => { jump(id); document.getElementById(id)?.focus({ preventScroll: true }) })
  }
  const notify = (text, cartLink = false) => {
    clearTimeout(timer.current)
    setToast({ text, cartLink })
    timer.current = setTimeout(() => setToast(null), 4800)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  const changeQty = (id, by) => setCart(prev => {
    const next = { ...prev, [id]: Math.max(0, (prev[id] || 0) + by) }
    if (!next[id]) delete next[id]
    return next
  })
  const apply = fields => { setFilter(fields); window.location.hash = 'dich-vu' }
  const choose = type => { if (type === 'shop') window.location.hash = 'cua-hang'; else apply({ ...emptyFilter, type }) }
  const filtered = services.filter(s => (!filter.type || s.type === filter.type) && matchesArea(s.area, filter.area) &&
    matchesPrice(s.price, filter.price))
  const hasFilters = Object.values(filter).some(Boolean)
  const reset = () => setFilter(emptyFilter)
  const renderProduct = product => <div id={'product-' + product.id} key={product.id} tabIndex="-1">
    <ProductCard product={product} view={() => open('product', product.id)}
      favorite={favorites.includes(product.id)}
      toggle={() => setFavorites(prev => prev.includes(product.id)
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id])}
      add={() => {
        changeQty(product.id, 1)
        notify('Đã thêm ' + product.name.toLocaleLowerCase('vi') + ' vào giỏ.', true)
      }} />
  </div>
  const renderService = service => <ServiceCard key={service.id} service={service}
    view={() => open('service', service.id)} book={() => open('booking', service.id)} />

  return <div id="trang-chu">
    <Header cartCount={Object.values(cart).reduce((a, b) => a + b, 0)} open={open} account={account} activeNavHash={activeNavHash} onSearch={startSearch} onNavigate={target => { if (target === '#dich-vu') reset() }} />
    {page ? <AccountForm key={page} mode={page} account={account}
      activitySummary={[[Object.values(cart).reduce((sum, n) => sum + n, 0), 'sản phẩm trong giỏ'], [bookings.length, 'lịch hẹn'], [favorites.length, 'mục yêu thích'], [orders.length, 'đơn hàng'], [Array.isArray(profile) ? profile.length : profile.name ? 1 : 0, 'hồ sơ thú cưng']].filter(([n]) => n).map(([n, label]) => n + ' ' + label).join(', ')}
      finish={async (next, transfer) => {
        if (transfer) await navigator.locks.request(ownersKey, () => {
          const owners = JSON.parse(localStorage.getItem(ownersKey)) || {}
          if (owners[next.id] === scope) return
          if ((owners.guest ?? '') !== scope) throw new Error('Guest activity changed')
          localStorage.setItem(ownersKey, JSON.stringify({ ...owners, [next.id]: scope, guest: crypto.randomUUID() + '.' }))
        })
        window.location.hash = 'goc-cua-ban'
        changeAccount(next)
        setModal({ type: 'account' })
      }}
      guest={() => { window.location.hash = 'goc-cua-ban' }} /> : <main id="noi-dung" tabIndex="-1">
      {!sectionPage && <>
      <section className="hero" aria-labelledby="hero-heading">
        <img className="hero-photo" src={photo('hero')} alt="Chó golden và mèo mướp nằm cạnh nhau trên chiếc ghế phủ chăn len." fetchPriority="high" width="2172" height="724" />
        <div className="container hero-inner"><div className="hero-copy">
          <div className="hero-kicker"><span />THÚ Y · LÀM ĐẸP · MUA SẮM</div>
          <h1 id="hero-heading">Yêu thương trọn vẹn,<br /><em>chăm sóc tận tâm.</em></h1>
          <p>Mọi điều bé cưng cần — từ chăm sóc sức khỏe, làm đẹp đến mua sắm — đều có tại Pet Station.</p>
          <button className="button primary hero-book" onClick={() => open('booking')}>Đặt lịch ngay <ArrowRight size={19} aria-hidden="true" /></button>
        </div></div>
      </section>
      <Categories choose={choose} aside={<a className="text-link" href="#dich-vu">Khám phá dịch vụ <ArrowRight size={15} /></a>} />
      <section className="shop-section home-new-products"><div className="container">
        <SectionTitle title="Sản phẩm mới" aside={<a className="text-link" href="#cua-hang">Xem cửa hàng <ArrowRight size={15} /></a>} />
        <div className="product-grid">{newProducts.map(renderProduct)}</div>
      </div></section>
      <section className="container section-services home-suggestions">
        <SectionTitle title="Gợi ý cho bé" aside={<a className="text-link" href="#dich-vu">Xem tất cả dịch vụ <ArrowRight size={15} /></a>} />
        <div className="service-grid">{suggestedServices.map(renderService)}</div>
      </section>
      </>}
      {sectionPage === 'services' && <>
      <section className="container section-services" id="dich-vu" tabIndex="-1">
        <SectionTitle title={hasFilters ? 'Dịch vụ phù hợp' : 'Tất cả dịch vụ'} aside={hasFilters &&
          <button className="text-link" onClick={reset}><RotateCcw size={15} />Xóa bộ lọc</button>} />
        {hasFilters && <p className="filter-summary" aria-live="polite">{filtered.length} dịch vụ{filter.type ? ' · ' + categoryName(filter.type) : ''}{filter.area ? ' · ' + filter.area : ''}{filter.price ? ' · ' + priceRanges[filter.price] : ''}</p>}
        <div className="service-grid">{filtered.map(renderService)}</div>
        {!filtered.length && <div className="empty-state"><p>Chưa có dịch vụ khớp các lựa chọn của bạn.</p><button className="button secondary" onClick={reset}>Xem tất cả dịch vụ</button></div>}
      </section>
      </>}
      {sectionPage === 'shop' && <>
      <section className="shop-section" id="cua-hang" tabIndex="-1"><div className="container">
        <SectionTitle title="Đồ dùng cho bé cưng" aside={<div className="shop-actions"><button className="text-link" onClick={() => open('favorites')}><Heart size={17} />Yêu thích ({favorites.length})</button><button className="text-link" onClick={() => open('cart')}>Xem giỏ hàng <ArrowRight size={16} /></button></div>} />
        <div className="product-grid">{products.map(renderProduct)}</div>
      </div></section>
      </>}
      {!sectionPage && <>
      <section className="benefit-section container"><SectionTitle title="Vì sao chọn Pet Station?" /><div className="benefit-grid">{benefits.map(([Icon, title, desc]) => <article key={title}><Icon size={27} strokeWidth={1.5} /><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <section className="stories-section"><div className="container"><SectionTitle title="Chuyện nhà có thú cưng" aside={<small>Câu chuyện minh họa</small>} />
        <div className="stories-grid">{stories.map(s => <figure key={s.name}><Quote size={24} /><blockquote>“{s.text}”</blockquote><figcaption><img src={photo(s.image)} loading="lazy" alt="" /><span><strong>{s.name}</strong><small>{s.pet}</small></span></figcaption></figure>)}</div>
      </div></section>
      </>}
      {sectionPage === 'knowledge' && <>
      <section className="container tips-section" id="kien-thuc" tabIndex="-1"><SectionTitle title="Góc kiến thức chăm bé" />
        <div className="tips-grid">{articles.map(a => <button className="article-card" onClick={() => open('article', a.id)} key={a.id}>
          <div><img src={photo(a.image)} loading="lazy" alt="" /></div><small>{a.category}</small><h3>{a.name}</h3><span>Đọc bài viết <ArrowUpRight size={16} /></span>
        </button>)}</div>
      </section>
      </>}
      {sectionPage === 'pets' && <section className="container pets-page" id="ho-so-thu-cung" tabIndex="-1">
        <h1>Hồ sơ thú cưng</h1>
        <div className="pets-sheet"><Profile profile={profile} save={setProfile} bookings={bookings} removeBooking={id => { setBookings(prev => prev.filter(b => b.id !== id)); notify('Đã hủy lịch hẹn mẫu.') }} /></div>
      </section>}
      {!sectionPage && <>
      <section className="faq-section container" id="cau-hoi"><div><h2>Câu hỏi thường gặp</h2><button className="text-link" onClick={() => open('contact')}>Liên hệ Pet Station <ArrowUpRight size={16} /></button></div>
        <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={17} /></summary><p>{answer}</p></details>)}</div>
      </section>
      </>}
    </main>}
    <Footer open={open} />
    <ContactWidget />
    <Dialogs {...{ modal, close, open, selectResult, visit, cart, changeQty, favorites, profile, setProfile, bookings, setBookings, orders, notify, account, changeAccount }}
      placeOrder={order => { setOrders(prev => [order, ...prev]); setCart({}); open('ordered', order.id) }} />
    <div className="toast-region" aria-live="polite">{toast && <div className="toast"><Check size={18} /><span>{toast.text}</span>{toast.cartLink && <button onClick={() => { setToast(null); open('cart') }}>Xem giỏ</button>}<button className="toast-close" aria-label="Đóng thông báo" onClick={() => setToast(null)}><X size={15} /></button></div>}</div>
  </div>
}
