import React from "react";
import "../styles/SearchBox.css";

function SearchBox({ city, setCity, onSearch }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={() => onSearch(city.trim())}>
        Search
      </button>
    </div>
  );
}

export default SearchBox;
