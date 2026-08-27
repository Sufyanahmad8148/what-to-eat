import { useState } from "react";
import Card from "../components/Card";

export default function Home() {
  const [mode, setMode] = useState(null);
  const [category, setCategory] = useState("Desi");
  const [budget, setBudget] = useState("");
  const [people, setPeople] = useState(1);
  const [results, setResults] = useState(null);

  async function getRecommendations(e) {
    e && e.preventDefault();
    const res = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode,
        category,
        budget: Number(budget),
        people: Number(people),
        location: null
      })
    });
    const data = await res.json();
    setResults(data);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <header className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold">What are we eating today?</h1>
        <p className="text-gray-600 mt-1">Top 3 personalized recommendations. Fast.</p>
      </header>

      <main className="max-w-xl mx-auto mt-6">
        <Card title="Choose mode">
          <div className="flex gap-3">
            <button onClick={() => setMode("cook")} className={`p-3 rounded-lg flex-1 ${mode==='cook'?'bg-green-100':'bg-white'}`}>👨‍🍳 Cook Yourself</button>
            <button onClick={() => setMode("order")} className={`p-3 rounded-lg flex-1 ${mode==='order'?'bg-blue-100':'bg-white'}`}>🍽️ Order From Outside</button>
          </div>
        </Card>

        <form onSubmit={getRecommendations}>
          <Card title="Session">
            <label className="block text-sm text-gray-700">Category</label>
            <select value={category} onChange={e=>setCategory(e.target.value)} className="mt-1 w-full p-2 border rounded">
              <option>Desi</option>
              <option>Fast Food</option>
              <option>Healthy</option>
              <option>Italian</option>
              <option>Asian</option>
            </select>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm text-gray-700">Budget (local)</label>
                <input value={budget} onChange={e=>setBudget(e.target.value)} className="mt-1 w-full p-2 border rounded" placeholder="e.g., 500" />
              </div>
              <div>
                <label className="block text-sm text-gray-700">People</label>
                <input type="number" value={people} onChange={e=>setPeople(e.target.value)} className="mt-1 w-full p-2 border rounded" min="1" />
              </div>
            </div>

            <div className="mt-3">
              <button type="submit" onClick={getRecommendations} className="w-full p-3 bg-indigo-600 text-white rounded">Get Top 3</button>
            </div>
          </Card>
        </form>

        {results && (
          <section className="mt-4">
            <h2 className="text-xl font-semibold">Top 3</h2>
            {results.map((r, i) => (
              <Card key={i} title={`🥇 ${i===0?'Best Match': i===1?'Second Best':'Third Best'} — ${r.title}`} subtitle={`${r.type} • ${r.cuisine || ''}`}>
                <p className="text-sm">Estimated cost: {r.estimatedTotal || r.estimatedCost}</p>
                <p className="text-sm">Why: {r.reason}</p>
              </Card>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
