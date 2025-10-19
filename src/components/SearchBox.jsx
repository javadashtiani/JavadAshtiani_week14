import React from "react";
import styles from "./SearchBox.module.css"
function SearchBox({ search, setSearch }) {
  return (
    <div className={styles.container}>
      <input
        value={search}
        type="text"
        placeholder="search..."
        onChange={(e) => setSearch(e.target.value.toLocaleLowerCase().trim())}
      />
    </div>
  );
}

export default SearchBox;
