import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, ChevronRight, CircleCheck, Clock3, Heart, MapPin, Minus, PawPrint, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react'
import { articles, categoryName, durationLabel, matchesPrice, priceRanges, displayDate, localDate, money, photo, products, services } from '../data'
import { validPhone } from './AccountForm'
import { matchesArea } from '../areas'
import { Checkout } from './Checkout'
import { ContactLinks } from './Layout'
import { AreaOptions } from './AreaOptions'
import { petSearchLabels, searchCatalog, searchScopes } from '../search'

function Dialog({ title, close, children }) {
  const dialog = useRef(null)
  const heading = useRef(null)
  useEffect(() => {
    const el = dialog.current
    const opener = document.activeElement
    el.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!el.querySelector('[data-first-focus]')) heading.current.focus()
    else el.querySelector('[data-first-focus]').focus()
    return () => { el.close(); document.body.style.overflow = overflow; opener?.focus?.({ preventScroll: true }) }
  }, [])
  return <dialog ref={dialog} className="dialog" aria-labelledby="dialog-heading" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close() } }}>
    <div className="dialog-head"><h2 id="dialog-heading" ref={heading} tabIndex="-1">{title}</h2><button className="icon-button" onClick={close} aria-label="Đóng cửa sổ"><X size={21} /></button></div>
    <div className="dialog-body">{children}</div>
  </dialog>
}

function BookingForm({ initial, bookings, profile, account, save }) {
  const pets = Array.isArray(profile) ? profile : profile.name ? [{ id: 'legacy', ...profile }] : []
  const [species, setSpecies] = useState('')
  const [id, setId] = useState(initial || '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [pet, setPet] = useState('')
  const [error, setError] = useState('')
  const [owner, setOwner] = useState(account?.name || '')
  const [phone, setPhone] = useState(account?.phone || '')
  const [review, setReview] = useState(false)
  const petsOfSpecies = pets.filter(item => item.species === petSearchLabels[species])
  const servicesFor = type => searchCatalog('', type).filter(item => item.scope === 'service')
  const serviceOptions = species ? servicesFor(species) : []
  const service = serviceOptions.find(item => item.id === id)
  const available = ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'].filter(slot =>
    new Date(date + 'T' + slot) > new Date() && !bookings.some(b => b.service === id && b.date === date && b.time === slot))

  function chooseSpecies(next) {
    const matchingPets = pets.filter(item => item.species === petSearchLabels[next])
    const oldSavedName = petsOfSpecies.some(item => item.name === pet)
    if (!pet || (oldSavedName && !matchingPets.some(item => item.name === pet))) {
      setPet(matchingPets.length === 1 ? matchingPets[0].name : '')
    }
    setSpecies(next)
    if (id && !servicesFor(next).some(item => item.id === id)) {
      setId('')
      setTime('')
      setError('Dịch vụ đã chọn không phù hợp. Hãy chọn dịch vụ khác cho bé.')
    } else {
      setError('')
    }
  }

  function confirm(e) {
    e.preventDefault()
    if (!species) return setError('Chọn loại thú cưng để tiếp tục.')
    if (!service) return setError('Chọn dịch vụ cho bé.')
    if (!pet.trim() || !owner.trim()) return setError('Vui lòng nhập tên bé và tên người đưa bé đến.')
    if (!validPhone(phone)) { e.currentTarget.elements.phone?.focus(); return setError('Nhập số điện thoại liên hệ, ví dụ 0901 234 567.') }
    if (!time && !review) return setError('Chọn ngày và khung giờ còn trống để tiếp tục.')
    if (!available.includes(time) || new Date(date + 'T' + time) <= new Date()) { setReview(false); return setError('Khung giờ đã qua hoặc vừa được chọn. Vui lòng chọn giờ khác.') }
    if (!review) { setError(''); setReview(true); return }
    save({ id: crypto.randomUUID(), service: id, pet: pet.trim(), species, owner: owner.trim(), phone: phone.trim(), date, time })
  }
  if (review) return <form className="dialog-form" onSubmit={confirm}>
    <h3 className="dialog-subhead" tabIndex="-1" ref={el => el?.focus()}>Bước 2/2 · Kiểm tra lịch hẹn</h3>
    <div className="review-box"><strong>{service.name}</strong><p>{service.provider} · {service.area}</p>
      <div><span>Ngày và giờ</span><strong>{displayDate(date)} · {time}</strong></div>
      <div><span>Thú cưng</span><strong>{pet} · {petSearchLabels[species]}</strong></div><div><span>Người liên hệ</span><strong>{owner} · {phone}</strong></div>
      <div className="review-total"><span>Giá từ</span><strong>{money(service.price)}</strong></div></div>
    <p className="demo-note">Lịch mẫu được lưu trong hồ sơ trên thiết bị này.</p>
    <button className="button primary">Xác nhận lịch hẹn mẫu</button><button type="button" className="text-link" onClick={() => setReview(false)}>Chỉnh sửa lịch hẹn</button>
  </form>
  return <form className="dialog-form" onSubmit={confirm}>
    <p className="demo-note">Bước 1/2 · Chọn loại thú cưng và dịch vụ. Lịch được lưu trên thiết bị này. Cơ sở sẽ không nhận yêu cầu.</p>
    <label>Loại thú cưng
      <select name="booking-species" required value={species} onChange={event => chooseSpecies(event.target.value)}>
        <option value="" disabled>Chọn loại thú cưng</option>
        {Object.entries(petSearchLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </label>
    <label><span id="booking-service-label">Dịch vụ</span><select required disabled={!species}
      aria-labelledby="booking-service-label" value={species ? id : ''}
      onChange={event => { setId(event.target.value); setTime(''); setError('') }}>
      <option value="">{species ? 'Chọn dịch vụ cho bé' : 'Chọn loại thú cưng trước'}</option>
      {serviceOptions.map(option => <option key={option.id} value={option.id}>{option.name}</option>)}
    </select></label>
    {service && <div className="booking-summary"><span><MapPin size={16} />{service.provider} · {service.area}</span><strong>Từ {money(service.price)}</strong></div>}
    <label>Tên bé cưng<input required disabled={!species} list="saved-pets" maxLength={40} value={pet} placeholder="Ví dụ: Bắp" onChange={e => setPet(e.target.value)} /><datalist id="saved-pets">{petsOfSpecies.map(item => <option key={item.id} value={item.name} />)}</datalist></label>
    <div className="two-fields"><label>Người đưa bé đến<input required autoComplete="name" maxLength={80} value={owner} onChange={e => setOwner(e.target.value)} /></label>
    <label>Số điện thoại liên hệ<input name="phone" required type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label></div>
    <div className="two-fields"><label>Ngày hẹn<input required disabled={!service} type="date" min={localDate()} value={date} onChange={e => { setDate(e.target.value); setTime('') }} /></label>
    <label><span id="booking-time-label">Khung giờ</span><select aria-labelledby="booking-time-label" required value={time} disabled={!service || !date || !available.length} onChange={e => setTime(e.target.value)}><option value="">Chọn giờ</option>{available.map(t => <option key={t}>{t}</option>)}</select></label></div>
    {service && date && !available.length && <p role="status">Ngày này đã hết giờ trống. Bạn hãy chọn ngày khác.</p>}
    {error && <p role="alert">{error}</p>}
    <button className="button primary" type="submit"><CalendarDays size={17} />Kiểm tra lịch hẹn</button>
  </form>
}

function SearchBox({ search, snapshot, selectResult }) {
  const [query, setQuery] = useState(snapshot?.query ?? search?.query ?? '')
  const [scope, setScope] = useState(snapshot?.scope ?? search?.scope ?? '')
  const [pet, setPet] = useState(snapshot?.pet ?? search?.pet ?? '')
  const [area, setArea] = useState(snapshot?.area ?? search?.area ?? '')
  const [price, setPrice] = useState(snapshot?.price || '')
  const results = searchCatalog(query, pet).filter(item => {
    if (scope && scope !== item.scope) return false
    return scope !== 'service' || (matchesArea(item.area, area) && matchesPrice(item.price, price))
  })

  const serviceArea = scope === 'service' ? area : ''
  return <div><label className="search-input"><Search size={18} /><input aria-label="Từ khóa tìm kiếm" placeholder="Tìm dịch vụ, sản phẩm, bài viết…" value={query} onChange={e => setQuery(e.target.value)} /></label>
    <div className="dialog-form search-filters">
      <label>Danh mục<select value={scope} onChange={event => setScope(event.target.value)}>
        <option value="">Tất cả danh mục</option>
        {Object.entries(searchScopes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label>Thú cưng<select value={pet} onChange={event => setPet(event.target.value)}>
        <option value="">Tất cả thú cưng</option>
        {Object.entries(petSearchLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      {scope === 'service' && <>
        <label>Khu vực<select value={area} onChange={event => setArea(event.target.value)}>
          <option value="">Tất cả khu vực</option>
          <AreaOptions services={services} />
        </select></label>
        <label>Khoảng giá<select value={price} onChange={event => setPrice(event.target.value)}>
          <option value="">Tất cả mức giá</option>
          {Object.entries(priceRanges).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select></label>
      </>}
    </div>
    <p className="result-summary" aria-live="polite">{results.length} kết quả{serviceArea && ' · ' + serviceArea}</p>
    {!results.length && <div className="empty-state"><Search size={23} /><p>{serviceArea ? 'Chưa có dịch vụ khớp với lựa chọn tại ' + serviceArea + '.' : 'Chưa có kết quả phù hợp. Hãy thử từ khóa ngắn hơn.'}</p>
      {serviceArea && <button className="button secondary" onClick={() => setArea('')}>Tìm ở tất cả khu vực</button>}</div>}
    <div className="result-list">{results.map(item => <button key={item.scope + '-' + item.id} data-first-focus={snapshot?.selected === item.scope + '-' + item.id || undefined} onClick={() => selectResult(item, { query, scope, pet, area, price, selected: item.scope + '-' + item.id, count: results.length })}>
      {item.scope !== 'service' && <img src={photo(item.image)} alt="" />}<span><strong>{item.name}</strong><small>{item.provider || item.kind}{item.area && ' · ' + item.area}</small>{item.price && <b className="result-price">{item.scope === 'service' ? 'Từ ' : ''}{money(item.price)} · {item.unit || durationLabel(item.duration)}</b>}</span><ChevronRight size={16} />
    </button>)}</div>
  </div>
}

export function Profile({ profile, save, bookings, removeBooking }) {
  const pets = Array.isArray(profile) ? profile : profile.name ? [{ id: 'legacy', ...profile }] : []
  const [editing, setEditing] = useState(null)
  const [cancelId, setCancelId] = useState(null)
  const [removeId, setRemoveId] = useState(null)
  const [draft, setDraft] = useState({ name: '', species: 'Chó', vaccineDate: '' })
  function startEditing(pet) {
    setEditing(pet?.id || 'new')
    setDraft(pet ? { ...pet } : { name: '', species: 'Chó', vaccineDate: '' })
  }
  function storePet(event) {
    event.preventDefault()
    const name = draft.name.trim()
    if (!name) return
    const updated = { ...draft, id: editing === 'new' ? crypto.randomUUID() : editing, name }
    save(editing === 'new' ? [...pets, updated] : pets.map(item => item.id === editing ? updated : item))
    setEditing(null)
  }
  return <>
    <p className="demo-note">Hồ sơ và lịch mẫu được lưu trong trình duyệt của bạn.</p>
    <div className="profile-heading"><h3 className="dialog-subhead">Các bé của bạn</h3><button className="button secondary" onClick={() => startEditing(null)}>Thêm bé cưng</button></div>
    {editing && <form className="dialog-form pet-form" onSubmit={storePet}>
      <div className="two-fields"><label>Tên bé cưng<input required pattern=".*\S.*" maxLength={40} value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
      <label>Loài<select value={draft.species} onChange={e => setDraft({ ...draft, species: e.target.value })}><option>Chó</option><option>Mèo</option><option>Khác</option></select></label></div>
      <label>Ngày nhắc tiêm theo sổ (nếu có)<input type="date" value={draft.vaccineDate} onChange={e => setDraft({ ...draft, vaccineDate: e.target.value })} /></label>
      <div className="pet-form-actions"><button className="button primary" type="submit"><Check size={16} />Lưu hồ sơ</button><button className="button secondary" type="button" onClick={() => setEditing(null)}>Bỏ qua</button></div>
    </form>}
    {!pets.length && !editing && <p className="empty-pets">Bạn chưa lưu bé cưng nào. Chọn “Thêm bé cưng” để bắt đầu.</p>}
    {pets.map(item => <div className="pet-item" key={item.id}>
      <div className="profile-row"><PawPrint /><div className="pet-summary"><strong>{item.name} · {item.species}</strong><p>{item.vaccineDate ? 'Ngày nhắc tiêm: ' + displayDate(item.vaccineDate) : 'Chưa có ngày nhắc tiêm.'}</p></div>
        <div className="pet-actions"><button onClick={() => startEditing(item)}>Chỉnh sửa {item.name}</button><button onClick={() => setRemoveId(item.id)}>Xóa hồ sơ {item.name}</button></div>
      </div>
      {removeId === item.id && <div className="pet-delete-confirm" role="group" aria-label={'Xác nhận xóa hồ sơ ' + item.name}>
        <p>Xóa hồ sơ của {item.name}? Lịch hẹn đã lưu vẫn được giữ.</p>
        <button onClick={() => setRemoveId(null)}>Giữ hồ sơ</button>
        <button onClick={() => { save(pets.filter(pet => pet.id !== item.id)); if (editing === item.id) setEditing(null); setRemoveId(null) }}>Xác nhận xóa</button>
      </div>}
    </div>)}
    <h3 className="dialog-subhead">Lịch hẹn đã lưu</h3>
    {!bookings.length && <p>Chưa có lịch hẹn mẫu trên thiết bị này.</p>}
    {[...bookings].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map(b => <div className="saved-booking" key={b.id}><CalendarDays size={18} /><div><strong>{services.find(s => s.id === b.service)?.name}</strong><p>{[b.pet, petSearchLabels[b.species], displayDate(b.date), b.time].filter(Boolean).join(' · ')}</p>
      {cancelId === b.id && <div className="cancel-actions"><span>Hủy lịch hẹn này?</span><button onClick={() => setCancelId(null)}>Giữ lịch</button><button onClick={() => { removeBooking(b.id); setCancelId(null) }}>Xác nhận hủy</button></div>}</div>{cancelId !== b.id && <button onClick={() => setCancelId(b.id)}>Hủy lịch</button>}</div>)}
  </>
}

function CartRow({ product, quantity, changeQty }) {
  const [removing, setRemoving] = useState(false)
  return <div className="cart-row">
    <img src={photo(product.image)} alt="" />
    <div><strong>{product.name}</strong><p>{product.unit} · {money(product.price)}</p>
      <div className="stepper"><button disabled={quantity === 1} aria-label={'Giảm số lượng ' + product.name} onClick={() => changeQty(product.id, -1)}><Minus size={14} /></button><span aria-label={'Số lượng ' + product.name}>{quantity}</span><button aria-label={'Tăng số lượng ' + product.name} onClick={() => changeQty(product.id, 1)}><Plus size={14} /></button></div>
      {removing && <div className="cancel-actions"><span>Xóa sản phẩm này khỏi giỏ?</span><button onClick={() => setRemoving(false)}>Giữ lại</button><button onClick={() => changeQty(product.id, -quantity)}>Xác nhận xóa</button></div>}
    </div>
    {!removing && <button className="icon-button" aria-label={'Xóa ' + product.name} onClick={() => setRemoving(true)}><Trash2 size={17} /></button>}
  </div>
}

export function Dialogs({ modal, close, open, selectResult, visit, cart, changeQty, favorites, profile, setProfile, bookings, setBookings, orders, placeOrder, notify, account, changeAccount }) {
  if (!modal) return null
  const { type, id } = modal
  let title, body
  if (type === 'search') {
    title = 'Kết quả tìm kiếm'
    body = <SearchBox search={modal.search} selectResult={selectResult} snapshot={modal.snapshot} />
  } else if (type === 'service') {
    const s = services.find(s => s.id === id)
    title = s.name
    body = <><img className="detail-photo" src={photo(s.image)} alt={s.name} /><div className="detail-meta"><span><MapPin size={16} />{s.provider} · {s.area}</span><span><Clock3 size={16} />{s.duration === 1440 ? '1 đêm' : s.duration + ' phút'}</span></div>
      <p>{s.detail}</p><div className="detail-price"><strong>Từ {money(s.price)}</strong><small>Điểm mẫu {s.rating}/5</small></div><p className="demo-note">Cơ sở và giá minh họa. Bạn có thể hủy lịch mẫu trong Hồ sơ thú cưng.</p>
      <button className="button primary" onClick={() => open('booking', id)}><CalendarDays size={16} />Đặt lịch dịch vụ này</button></>
  } else if (type === 'product') {
    const p = products.find(item => item.id === id)
    title = p.name
    body = <><img className="detail-photo" src={photo(p.image)} alt="" /><div className="detail-price"><span>{p.unit}</span><strong>{money(p.price)}</strong></div><p>{p.description}</p>
      <button className="button primary" onClick={() => { changeQty(id, 1); open('cart') }}><ShoppingBag size={16} />Thêm vào giỏ hàng</button></>
  } else if (type === 'booking') {
    title = 'Đặt lịch cho bé cưng'
    body = <BookingForm initial={id} profile={profile} account={account} bookings={bookings} save={b => { setBookings(prev => [...prev, b]); open('booked', b.id) }} />
  } else if (type === 'booked') {
    const b = bookings.find(item => item.id === id)
    title = 'Đã lưu lịch hẹn mẫu'
    body = b && <div className="confirmation"><CircleCheck size={44} /><h3>{services.find(s => s.id === b.service)?.name}</h3><p>{[b.pet, petSearchLabels[b.species], displayDate(b.date) + ' lúc ' + b.time].filter(Boolean).join(' · ')}</p><button className="button primary" onClick={() => open('profile')}>Xem lịch trong hồ sơ <ArrowRight size={16} /></button></div>
  } else if (type === 'profile') {
    title = 'Hồ sơ thú cưng'; body = <Profile profile={profile} save={setProfile} bookings={bookings} removeBooking={id => { setBookings(prev => prev.filter(b => b.id !== id)); notify('Đã hủy lịch hẹn mẫu.') }} />
  } else if (type === 'cart') {
    title = 'Giỏ hàng của bạn'
    const entries = products.filter(p => cart[p.id] > 0)
    body = entries.length ? <><div className="cart-list">{entries.map(p => <CartRow key={p.id} product={p} quantity={cart[p.id]} changeQty={changeQty} />)}</div>
      <div className="detail-price"><span>Tạm tính</span><strong>{money(entries.reduce((sum, p) => sum + cart[p.id] * p.price, 0))}</strong></div><button className="button primary" onClick={() => open('checkout')}>Tiếp tục đặt hàng <ArrowRight size={16} /></button></> : <div className="empty-state"><ShoppingBag /><p>Giỏ hàng đang trống.</p><button className="button secondary" onClick={() => visit('cua-hang')}>Khám phá sản phẩm</button></div>
  } else if (type === 'checkout') {
    title = 'Xác nhận đơn hàng'
    body = <Checkout entries={products.filter(p => cart[p.id] > 0)} cart={cart} account={account} back={() => open('cart')} placeOrder={placeOrder} />
  } else if (type === 'ordered') {
    const order = orders.find(o => o.id === id)
    title = 'Đã lưu đơn hàng mẫu'
    body = order && <div className="confirmation"><CircleCheck size={42} /><h3>Đơn #{order.id.slice(0, 8).toUpperCase()}</h3><p>{order.name} · {order.area}<br />Tổng cộng {money(order.total)}</p><button className="button primary" onClick={() => open('orders')}>Xem đơn đã lưu</button></div>
  } else if (type === 'orders') {
    title = 'Đơn hàng đã lưu'
    body = orders.length ? orders.map(order => <details key={order.id} className="order-entry"><summary>#{order.id.slice(0, 8).toUpperCase()} · {new Date(order.created).toLocaleDateString('vi-VN')} · {money(order.total)}</summary>
      <div className="review-box">{order.items.map(item => <div key={item.id}><span>{item.name}{item.unit && ' · ' + item.unit} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong></div>)}<p>{order.name} · {order.phone}<br />{order.street}, {order.area}</p></div></details>) : <div className="empty-state"><ShoppingBag /><p>Bạn chưa lưu đơn hàng nào.</p><button className="button secondary" onClick={() => visit('cua-hang')}>Xem cửa hàng</button></div>
  } else if (type === 'favorites') {
    title = 'Sản phẩm yêu thích'
    body = favorites.length ? <><p className="demo-note">Các sản phẩm bạn đánh dấu được lưu trên thiết bị này.</p><div className="result-list">{products.filter(p => favorites.includes(p.id)).map(p => <button key={p.id} onClick={() => open('product', p.id)}><img src={photo(p.image)} alt="" /><span><strong>{p.name}</strong><small>{money(p.price)}</small></span><ChevronRight size={16} /></button>)}</div></> : <div className="empty-state"><Heart size={30} /><p>Chưa có sản phẩm yêu thích. Chạm vào biểu tượng trái tim ở sản phẩm để lưu tại đây.</p><button className="button secondary" onClick={() => visit('cua-hang')}>Xem cửa hàng</button></div>
  } else if (type === 'account') {
    title = 'Góc của bạn'
    body = <><p className="demo-note">{account ? [account.name, account.email].filter(Boolean).join(' · ') : 'Bạn đang dùng hồ sơ khách trên thiết bị này.'}</p><div className="account-links">
      {account && <button onClick={() => open('details')}>Thông tin tài khoản <ChevronRight /></button>}
      <button onClick={() => open('profile')}><PawPrint />Hồ sơ & lịch hẹn <ChevronRight /></button><button onClick={() => open('cart')}><ShoppingBag />Giỏ hàng <ChevronRight /></button>
      <button onClick={() => open('orders')}>Đơn hàng đã lưu <ChevronRight /></button>
      {account && <><button onClick={() => open('recovery')}>Cấp mã khôi phục mới <ChevronRight /></button><button onClick={() => { window.location.hash = 'trang-chu'; changeAccount(null) }}>Đăng xuất</button></>}</div><h3 className="dialog-subhead"><Heart size={18} />Sản phẩm yêu thích</h3>
      {!favorites.length ? <p>Chạm vào trái tim trên sản phẩm để lưu vào đây.</p> : <div className="result-list">{products.filter(p => favorites.includes(p.id)).map(p => <button key={p.id} onClick={() => open('product', p.id)}><img src={photo(p.image)} alt="" /><span>{p.name}</span><ChevronRight size={16} /></button>)}</div>}</>
  } else if (type === 'article') {
    const a = articles.find(a => a.id === id); title = a.name
    body = <article className="article-detail"><img className="detail-photo" src={photo(a.image)} alt="" />{a.body.map(([heading, paragraph]) => <section key={heading}><h3>{heading}</h3><p>{paragraph}</p></section>)}</article>
  } else if (type === 'policy') {
    title = 'Chính sách đặt lịch mẫu'
    body = <><p>Giá trên thẻ là mức khởi điểm minh họa. Bạn xem mô tả, cơ sở và thời lượng trước khi chọn giờ.</p><p>Lịch được lưu trên thiết bị. Bạn có thể hủy miễn phí trong mục Hồ sơ thú cưng. Bản trải nghiệm không thu phí hay giữ chỗ tại cơ sở thực.</p></>
  } else if (type === 'contact') {
    title = 'Liên hệ Pet Station'
    body = <div className="contact-links"><ContactLinks /></div>
  } else {
    title = 'Hướng dẫn đặt lịch'
    body = <><ol className="help-list"><li>Chọn dịch vụ theo nhu cầu, khu vực và khoảng giá.</li><li>Mở chi tiết để xem cơ sở, giá khởi điểm và thời lượng.</li><li>Nhập tên bé, chọn ngày giờ rồi lưu lịch mẫu. Xem lại hoặc hủy lịch trong Hồ sơ thú cưng.</li></ol><button className="button primary" onClick={() => open('booking')}>Chọn lịch cho bé <ArrowRight size={16} /></button></>
  }
  return <Dialog key={type + '-' + (id || '')} title={title} close={close}>{modal.returnCount && <button className="text-link back-results" onClick={close}>← Quay lại {modal.returnCount} kết quả</button>}{body}</Dialog>
}
