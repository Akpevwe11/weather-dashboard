import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onSearch, loading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <div className="search-input-container">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Enter city name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="search-input"
                    disabled={loading}
                />
            </div>
            <button
                type="submit"
                className="search-button"
                disabled={loading || !query.trim()}
            >
                {loading ? 'Searching...' : 'Search'}
            </button>
        </form>
    );
};

export default SearchBar;


