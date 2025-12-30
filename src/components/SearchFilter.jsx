import React, { useState } from "react";
function SearchWithFilter(props) {
  const items = ["Adib", "Shaghayegh", "Football", "Basketball"];
  const [query, setQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState(items);

  const searchHandler = (inputQuery) => {
    setQuery(inputQuery);

    const newList = items.filter((item) =>
      item.toLowerCase().includes(inputQuery.toLowerCase())
    );
    setFilteredItems(newList);
  };
  return (
    <>
      <input onChange={(e) => searchHandler(e.target.value)} />
      {filteredItems.map((item) => (
        <div>{item}</div>
      ))}
    </>
  );
}

export default SearchWithFilter;
