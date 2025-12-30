import { useState } from "react";

function Pagination() {
  const items = Array.from({ length: 100 }, (_, i) => "item" + i);
  const [page, setPage] = useState(1);
  const showItems = items.slice((page - 1) * 10, page * 10);
  return (
    <>
      {showItems.map((item) => (
        <div>{item}</div>
      ))}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      {" " + page + " "}
      <button disabled={page === 10} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </>
  );
}

export default Pagination;
