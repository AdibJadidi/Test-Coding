import { useEffect, useState } from "react";

export default function FetchData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const fetchUser = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal,
        });
        const data = await res.json();
        console.log("data", data);
        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();

    return () => controller.abort();
  }, []);

  if (loading) {
    return "loading...";
  }
  return (
    <>
      {users.map((user) => (
        <div key={user.id}>
          {user?.name} -- {user?.username}
        </div>
      ))}
    </>
  );
}
