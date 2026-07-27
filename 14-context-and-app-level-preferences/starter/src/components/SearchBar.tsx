import type { Ref } from 'react'

type SearchBarProps = {
  query: string
  onQueryChange: (query: string) => void
  inputRef: Ref<HTMLInputElement>
}

function SearchBar({
  query,
  onQueryChange,
  inputRef,
}: SearchBarProps) {
  return (
    <div className="search-bar">
      <label htmlFor="course-search">Search courses</label>
      <input
        ref={inputRef}
        id="course-search"
        type="search"
        value={query}
        placeholder="Try css or types"
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar
