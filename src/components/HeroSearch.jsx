import { useState } from 'react'
import { ArrowUpRight, BookOpen, ChevronDown, MapPin, PawPrint, Search, ShoppingBag } from 'lucide-react'
import { articles, normalize, products, services } from '../data'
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
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const localSearch = scope.id === 'service'
  const suggestions = scope.entries.filter(item => (!localSearch || matchesArea(item.area, area)) && normalize(item.name).includes(normalize(query)))

  function search(text) {
    setSuggestionsOpen(false)
    onSearch({ scope: scope.id, label: scope.label, query: text.trim(), area: localSearch ? area : '' })
  }

  return <form className="hero-search" role="search" aria-label="Tìm trên Pet Station"
    onSubmit={event => { event.preventDefault(); search(query) }}>
    <fieldset className="search-scopes">
      <legend className="sr-only">Tìm trong danh mục</legend>
      {scopes.map(item => <label key={item.id}>
        <input type="radio" name="search-scope" className="sr-only" value={item.id} checked={scope.id === item.id}
          onChange={() => { setScope(item); setQuery(''); setSuggestionsOpen(false) }} />
        <span><item.Icon size={15} aria-hidden="true" />{item.label}</span>
      </label>)}
    </fieldset>
    <div className="hero-search-bar">
      <div className="hero-query" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setSuggestionsOpen(false) }}>
        <span>{scope.id === 'article' ? 'Tìm bài viết' : 'Tìm ' + scope.label.toLocaleLowerCase('vi')}</span>
        <input type="search" aria-label={scope.id === 'article' ? 'Tìm bài viết' : 'Tìm ' + scope.label.toLocaleLowerCase('vi')} aria-expanded={suggestionsOpen && suggestions.length > 0} aria-controls="hero-suggestions" autoComplete="off" value={query} placeholder={scope.placeholder} onFocus={() => setSuggestionsOpen(true)} onKeyDown={event => { if (event.key === 'Escape') setSuggestionsOpen(false) }} onChange={event => { setQuery(event.target.value); setSuggestionsOpen(true) }} />
        {suggestionsOpen && suggestions.length > 0 && <div className="hero-suggestions" id="hero-suggestions" role="listbox" aria-label={'Gợi ý ' + scope.label.toLocaleLowerCase('vi')}>
          {suggestions.map(item => <button type="button" role="option" aria-selected={false} key={item.id} onPointerDown={event => event.preventDefault()} onClick={() => { setQuery(item.name); search(item.name) }}>{item.name}</button>)}
        </div>}
      </div>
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
