import React, { useState } from 'react'

interface Props {
    placeholder?: string;

    onQuery: (query: string) => void;
}

export const SearchBar = ({ placeholder = 'Buscar', onQuery }: Props) => {

    const [query, setQuery] = useState('');

    const handleSearch = () => {
        onQuery(query);
        //setQuery('');
    };



    const handlekeyDown = (event) => {
        if (event.key == 'Enter') {
            handleSearch();
        }
    }

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key == 'Enter') {
                        handleSearch();
                    }
                }}
            />

            <button onClick={handleSearch}>Buscar</button>
        </div >
    )
}
