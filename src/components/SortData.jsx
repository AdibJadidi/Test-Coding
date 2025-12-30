export default function SortData(params) {
  const users = [
    { id: 1, name: "Ali", age: 17, active: true },
    { id: 2, name: "Sara", age: 22, active: false },
    { id: 3, name: "Reza", age: 30, active: true },
    { id: 4, name: "Mina", age: 25, active: true },
  ];
  const sortedUsers = [...users].sort((a, b) => a.age - b.age);
  const sortedNameUsers = [...users].sort((a, b) => {
    if (a.name > b.name) return 1;
    if (a.name < b.name) return -1;
    else return 0;
  });

  return (
    <>
      users {JSON.stringify(users)}
      <br />
      sortedNameUsers {JSON.stringify(sortedNameUsers)}
    </>
  );
}
