import { ArrowRight, ChevronDown, ChevronRight, Heart, MapPin, Search, ShoppingBag, SlidersHorizontal, Star, Wallet, PawPrint } from 'lucide-react'
import { categories, categoryName, durationLabel, matchesPrice, priceRanges, services, money, photo } from '../data'
import { AreaOptions } from './AreaOptions'

export function SectionTitle({ title, aside }) {
  return <div className="section-title"><h2>{title}</h2>{aside}</div>
}

export function Categories({ choose, aside }) {
  return <section className="container categories" id="danh-muc">
    <SectionTitle title="Bé cưng cần gì hôm nay?" aside={aside} />
    <div className="category-grid">{categories.map(c => <button key={c.id} className="category-card group" onClick={() => choose(c.id)}>
      <img src={photo('category-' + c.id)} alt="" width="560" height="280" />
      <span>{c.name}<ChevronRight size={16} /></span>
    </button>)}</div>
  </section>
}

export const emptyFilter = { type: '', area: '', price: '' }
export function ServiceFilter({ draft, setDraft, submit }) {
  const fields = [
    { key: 'type', label: 'Loại dịch vụ', Icon: PawPrint, all: 'Tất cả dịch vụ', choices: categories.filter(c => c.id !== 'shop').map(c => [c.id, c.name]) },
    { key: 'area', label: 'Khu vực', Icon: MapPin, all: 'Tất cả khu vực' },
    { key: 'price', label: 'Khoảng giá', Icon: Wallet, all: 'Tất cả mức giá', choices: Object.entries(priceRanges) },
  ]
  return <section className="container finder-wrap" id="tim-dich-vu">
    <form className="finder" onSubmit={e => { e.preventDefault(); submit() }}>
      <div className="finder-heading"><SlidersHorizontal size={22} /><h2>Tìm dịch vụ phù hợp</h2></div>
      <div className="filter-fields">{fields.map(({ key, label, Icon, all, choices }) => <label key={key} className="picker">
        <span id={'filter-' + key}><Icon size={15} />{label}</span><select aria-labelledby={'filter-' + key} value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })}><option value="">{all}</option>{key === 'area' ? <AreaOptions services={services.filter(s => (!draft.type || s.type === draft.type) && matchesPrice(s.price, draft.price))} /> : choices.map(([v, text]) => <option value={v} key={v}>{text}</option>)}</select><ChevronDown className="picker-caret" size={16} />
      </label>)}<button className="button primary" type="submit"><Search size={18} />Tìm kiếm</button></div>
    </form>
  </section>
}

export function ServiceCard({ service: s, view, book }) {
  return <article className="service-card">
    <div className="service-photo"><img loading="lazy" src={photo(s.image)} alt={s.name} /><span>{categoryName(s.type)}</span></div>
    <div className="service-copy">
      <div className="service-meta"><span><MapPin size={14} />{s.area}</span><span><Star className="star" size={14} />{s.rating} <small>(mẫu)</small></span></div>
      <h3>{s.name}</h3><small>{s.provider} · {durationLabel(s.duration)}</small><p>{s.description}</p>
      <div className="service-bottom"><span>Từ <strong>{money(s.price)}</strong></span><div className="service-actions"><button onClick={view} aria-label={'Xem chi tiết ' + s.name}>Chi tiết</button><button className="book-small" onClick={book} aria-label={'Đặt lịch ' + s.name}>Đặt lịch</button></div></div>
    </div>
  </article>
}

export function ProductCard({ product: p, favorite, toggle, add, view }) {
  return <article className="product-card">
    <div className="product-photo"><img src={photo(p.image)} loading="lazy" alt={p.name} /><button aria-pressed={favorite} aria-label={(favorite ? 'Bỏ yêu thích ' : 'Yêu thích ') + p.name} onClick={toggle}><Heart size={17} fill={favorite ? 'currentColor' : 'none'} /></button></div>
    <div className="product-info"><div><small>{p.category}</small><h3><button className="product-title" onClick={view}>{p.name}</button></h3><small>{p.unit}</small><strong>{money(p.price)}</strong></div><button className="add-product" aria-label={'Thêm ' + p.name + ' vào giỏ'} onClick={add}><ShoppingBag size={17} /><span aria-hidden="true">+</span></button></div>
  </article>
}
