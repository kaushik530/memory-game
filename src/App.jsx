import { useEffect, useState } from "react";
import Card from "./components/Card.jsx";
import { hasBeenClicked, shuffleCards } from "./game/gameLogic.jsx";
function App() {
  const url = import.meta.env.VITE_POKEMON_API_URL;
  const [pokemonData, setPokemonData] = useState([]);
  const [score, setScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [clicked, setClicked] = useState(new Set());
  useEffect(() => {
    const getPokeData = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const pokemonList = await Promise.all(
          data.results.map(async (e) => {
            const response = await fetch(e.url);

            if (!response.ok) {
              throw new Error(`HTTP error: ${response.status}`);
            }

            const pokemonItem = await response.json();

            return {
              id: pokemonItem.id,
              name: pokemonItem.name,
              image: pokemonItem.sprites.front_default,
            };
          }),
        );
        setPokemonData(pokemonList); //pokemon data initialization
      } catch (error) {
        console.error("Error fetching Pokémon data:", error);
      }
    };

    getPokeData();
  }, [url]);
  const handleScore = (selectedId) => {
    if (hasBeenClicked(clicked, selectedId)) {
      setMaxScore(Math.max(maxScore, score));
      setScore(0);
      setClicked(new Set());
      return;
    }
    setClicked((prev) => {
      const updated = new Set(prev);
      updated.add(selectedId);
      return updated;
    });
    setScore(score + 1);
  };
  const handleClick = (id) => {
    setPokemonData(shuffleCards(pokemonData));
    console.log(id);
    handleScore(id);
  };
  return (
    <div className="main">
      <div>
        <h2>Score:{score}</h2>
        <h2>maxScore:{maxScore}</h2>
      </div>
      <div className="container">
        {pokemonData.slice(0, 12).map((pokemon) => {
          return (
            <Card
              onClick={handleClick}
              id={pokemon.id}
              key={pokemon.id}
              image={pokemon.image}
              name={pokemon.name}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
