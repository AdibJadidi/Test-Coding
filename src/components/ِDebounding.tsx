import { useEffect, useState } from "react";

export default function Debouncing() {
  const searchAPI = (query) => {
    return fetch(`https://api.example.com/search?q=${query}`).then((res) =>
      res.json()
    );
  };
  const [result, setResult] = useState([]);
  const [searchParam, setSearchParam] = useState("");
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchParam) searchAPI(searchParam).then((data) => setResult(data));
    }, 1000);

    return () => {
      clearTimeout(delayDebounceFn);
    };
  }, [searchParam]);

  return (
    <>
      <input onChange={(e) => setSearchParam(e.target.value)} />
      <ul></ul>
    </>
  );
}
