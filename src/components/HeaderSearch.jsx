import { useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { searchCatalog, searchScopes } from '../search'

const popularSearches = [
  'Khám thú y', 'Tiêm phòng', 'Tắm cho chó', 'Chải lông cho mèo',
  'Hạt cho mèo', 'Sữa tắm', 'Đồ chơi', 'Đai ngực',
]

export function HeaderSearch({ onSearch }) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const input = useRef(null)
  const suggestions = showSuggestions && query.trim() ? searchCatalog(query).slice(0, 5) : []
  const showPopular = showSuggestions && !query.trim()

  function search(text = query, scope = '') {
    setShowSuggestions(false)
    onSearch({ query: text.trim(), scope })
  }

  function selectSearch(text, scope) {
    input.current.focus({ preventScroll: true })
    setQuery(text)
    search(text, scope)
  }

  return <form className="header-search" role="search" aria-label="Tìm trên Pet Station"
    onSubmit={event => { event.preventDefault(); search() }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setShowSuggestions(false)
    }}
    onKeyDown={event => {
      if (event.key === 'Escape' && (showPopular || suggestions.length)) {
        event.preventDefault()
        input.current.focus()
        setShowSuggestions(false)
      }
    }}>
    <div className="header-search-bar">
      <input ref={input} type="search" aria-label="Tìm dịch vụ, sản phẩm, bài viết"
        autoComplete="off" placeholder="Tìm dịch vụ, sản phẩm, bài viết…" value={query}
        onFocus={() => setShowSuggestions(true)}
        onClick={() => setShowSuggestions(true)}
        onChange={event => { setQuery(event.target.value); setShowSuggestions(true) }} />
      <button type="submit" aria-label="Tìm kiếm"><Search size={19} aria-hidden="true" /></button>
    </div>
    {showPopular && <div className="header-suggestions popular-searches" role="group" aria-labelledby="popular-search-title">
      <p id="popular-search-title">Tìm kiếm phổ biến</p>
      <ul>{popularSearches.map(text => <li key={text}>
        <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => selectSearch(text)}>{text}</button>
      </li>)}</ul>
    </div>}
    {suggestions.length > 0 && <ul className="header-suggestions" aria-label="Gợi ý tìm kiếm">
      {suggestions.map(item => <li key={item.scope + '-' + item.id}>
        <button type="button" onMouseDown={event => event.preventDefault()} onClick={() => selectSearch(item.name, item.scope)}>
          <span>{item.name}</span><small>{searchScopes[item.scope]}</small>
        </button>
      </li>)}
    </ul>}
  </form>
}
