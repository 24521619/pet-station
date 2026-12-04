import { useState } from 'react'
import { ArrowUpRight, BookOpen, ChevronDown, MapPin, PawPrint, Search, ShoppingBag } from 'lucide-react'
import { articles, products, services } from '../data'
import { matchesArea } from '../areas'
import { AreaOptions } from './AreaOptions'

const scopes = [
  { id: 'service', label: 'Dịch vụ', Icon: PawPrint, placeholder: 'Khám thú y, tiêm phòng…', entries: services, suggestions: ['Khám thú y', 'Spa', 'Khách sạn'] },
  { id: 'product', label: 'Sản phẩm', Icon: ShoppingBag, placeholder: 'Hạt cho mèo, bát gốm…', entries: products, suggestions: ['Thức ăn', 'Bát gốm', 'Lược chải lông'] },
  { id: 'article', label: 'Kiến thức', Icon: BookOpen, placeholder: 'Đi khám, chải lông…', entries: articles, suggestions: ['Đi khám', 'Chải lông', 'Sống cùng thú cưng'] },
]

export function HeroSearch({ onSearch }) {
  const [scope, setScope] = useState(scopes[0])
  const [query, setQuery] = useState('')
  const [area, setArea] = useState('')
  const localSearch = scope.id === 'service'

  function search(text) {
    onSearch({ scope: scope.id, label: scope.label, query: text.trim(), area: localSearch ? area : '' })
  }

  return <form className="hero-search" role="search" aria-label="Tìm trên Pet Station"
    onSubmit={event => { event.preventDefault(); search(query) }}>
    <fieldset className="search-scopes">
      <legend className="sr-only">Tìm trong danh mục</legend>
      {scopes.map(item => <label key={item.id}>
        <input type="radio" name="search-scope" className="sr-only" value={item.id} checked={scope.id === item.id}
          onChange={() => { setScope(item); setQuery('') }} />
        <span><item.Icon size={15} aria-hidden="true" />{item.label}</span>
      </label>)}
    </fieldset>
    <div className="hero-search-bar">
      <label className="hero-query">
        <span>{scope.id === 'article' ? 'Tìm bài viết' : 'Tìm ' + scope.label.toLocaleLowerCase('vi')}</span>
        <input type="search" list="hero-suggestions" autoComplete="off" value={query} placeholder={scope.placeholder} onChange={event => setQuery(event.target.value)} />
      </label>
      <datalist id="hero-suggestions">{scope.entries.filter(item => !localSearch || matchesArea(item.area, area)).map(item =>
        <option key={item.id} value={item.name} />
      )}</datalist>
      {localSearch && <label className="hero-area">
        <span id="hero-area-label"><MapPin size={13} aria-hidden="true" />Khu vực</span>
        <select aria-labelledby="hero-area-label" value={area} onChange={event => setArea(event.target.value)}>
          <option value="">Tất cả khu vực</option>
          <AreaOptions services={services} />
        </select>
        <ChevronDown size={14} aria-hidden="true" />
      </label>}
      <button className="button primary" type="submit"><Search size={17} aria-hidden="true" />Tìm kiếm</button>
    </div>
    <div className="search-shortcuts" role="group" aria-label="Tìm nhanh">
      <span>Tìm nhanh</span>
      {scope.suggestions.map(text => <button type="button" key={text}
        onClick={() => { setQuery(text); search(text) }}>{text}<ArrowUpRight size={13} aria-hidden="true" /></button>)}
    </div>
  </form>
}
