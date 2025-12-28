import { useState } from "react";

export default function App() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError("");
    setMeals([]);

    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const data = await res.json();

      if (!data.meals) {
        setError("No recipes found");
      } else {
        setMeals(data.meals);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>🍽 Food Recipe App</h1>
        <p>Search your favorite meals</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search recipe (chicken, pasta...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={fetchRecipes}>Search</button>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {meals.map((meal) => (
          <div className="card" key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strArea} • {meal.strCategory}</p>
            <a href={meal.strYoutube} target="_blank" rel="noreferrer">
              ▶ Watch Recipe
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
