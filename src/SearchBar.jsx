import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (!value.trim()) return;
    onSearch(value.trim());
    setValue(""); // optional: clear input after search
  };

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <input
          placeholder="Search GitHub username"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>
      <button className="btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}
