import { useState } from 'react'
import './SearchInput.css'

interface SearchInputProps {
  onSearch: (query: string) => void
  isLoading: boolean
}

export const SearchInput = ({ onSearch, isLoading }: SearchInputProps) => {
  const [query, setQuery] = useState('')
  const maxLength = 300
  const remainingChars = maxLength - query.length

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && !isLoading) {
      onSearch(query.trim())
    }
  }

  return (
    <div className="search-container">
      <h1 className="search-title">Find Your Perfect Airbnb Property</h1>
      <p className="search-subtitle">
        Describe what you're looking for in natural language
      </p>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="input-wrapper">
          <textarea
            className="search-input"
            value={query}
            onChange={(e) => {
              if (e.target.value.length <= maxLength) {
                setQuery(e.target.value)
              }
            }}
            placeholder="e.g., looking for a beach side property for a family of 4, the property must be clean and available under the budget of 3000 per night"
            rows={4}
            maxLength={maxLength}
            disabled={isLoading}
          />
          <div className="input-footer">
            <span className={`char-count ${remainingChars < 50 ? 'warning' : ''}`}>
              {remainingChars} characters remaining
            </span>
            <button
              type="submit"
              className="search-button"
              disabled={!query.trim() || isLoading}
            >
              {isLoading ? 'Searching...' : 'Search Properties'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

