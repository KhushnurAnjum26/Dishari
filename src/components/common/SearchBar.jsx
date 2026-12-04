import { Search } from 'lucide-react'

// A text box with a search icon.
// The parent page owns the text (value) and gets each change through onChange.
function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search size={16} className="muted absolute top-1/2 left-3 -translate-y-1/2" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="input pl-9"
      />
    </div>
  )
}

export default SearchBar