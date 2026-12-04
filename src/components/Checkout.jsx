import { useState } from 'react'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { money } from '../data'
import { AreaOptions } from './AreaOptions'
import { validPhone } from './AccountForm'

export function Checkout({ entries, cart, account, placeOrder, back }) {
  const [error, setError] = useState('')
  const items = entries.map(p => ({ id: p.id, name: p.name, unit: p.unit, price: p.price, quantity: cart[p.id] }))
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const details = Object.fromEntries(new FormData(form))
    if (!details.name.trim() || !details.street.trim()) return setError('Vui lòng nhập tên người nhận và địa chỉ.')
    if (!validPhone(details.phone)) { form.elements.phone.focus(); return setError('Số điện thoại chưa hợp lệ.') }
    if (!items.length) return back()
    placeOrder({ id: crypto.randomUUID(), created: new Date().toISOString(), ...details, items, total })
  }
  return <form className="dialog-form" onSubmit={submit}>
    <button className="text-link" type="button" onClick={back}><ArrowLeft size={15} />Trở lại giỏ hàng</button>
    <div className="review-box">{items.map(item => <div key={item.id}><span>{item.name} · {item.unit} × {item.quantity}</span><strong>{money(item.price * item.quantity)}</strong></div>)}
      <div className="review-total"><span>Tổng cộng</span><strong>{money(total)}</strong></div></div>
    <label>Tên người nhận<input name="name" required autoComplete="name" defaultValue={account?.name} maxLength={80} /></label>
    <div className="two-fields"><label>Số điện thoại<input type="tel" name="phone" autoComplete="tel" required defaultValue={account?.phone} /></label>
      <label><span id="delivery-area">Khu vực giao hàng</span><select aria-labelledby="delivery-area" name="area" defaultValue={account?.area || ''} required><option value="">Chọn khu vực</option><AreaOptions /></select></label></div>
    <label>Số nhà, đường và phường/xã<input name="street" required autoComplete="street-address" maxLength={180} /></label>
    <p className="demo-note">Đơn mẫu được lưu trên thiết bị để bạn xem lại. Không phát sinh thanh toán hoặc giao hàng.</p>
    {error && <p role="alert">{error}</p>}
    <button className="button primary"><ShoppingBag size={17} />Xác nhận đơn mẫu</button>
  </form>
}
