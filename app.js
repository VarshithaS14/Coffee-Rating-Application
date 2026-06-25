import { useEffect, useState } from "react";

function App() {
  const [coffees, setCoffees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/coffees")
      .then(res => res.json())
      .then(data => setCoffees(data));
  }, []);

  const handleVote = async (id) => {
    const res = await fetch(`http://localhost:5000/api/coffees/${id}/vote`, { method: "POST" });
    const updated = await res.json();
    setCoffees(coffees.map(c => c.id === id ? updated : c));
  };

  return (
    <div>
      <h1>Coffee Ratings</h1>
      {coffees.map(c => (
        <div key={c.id}>
          {c.name} - {c.votes} votes 
          <button onClick={() => handleVote(c.id)}>Vote</button>
        </div>
      ))}
    </div>
  );
}
export default App;