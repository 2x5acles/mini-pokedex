import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [page, setPage] = useState(0);
  const offset = page * 20;

  const fetchPokemon = async (offset) => {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`);
    return response.data;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ['pokemon', offset],
    queryFn: () => fetchPokemon(offset),
  });
  
  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong!</p>;

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-4xl font-bold text-emerald-600 text-center mb-8">
          Mini Pokédex
        </h1>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.results.map((pokemon) => (
            <li key={pokemon.name} className="text-center">
              <Link
                to={`/pokemon/${pokemon.name}`}
                className="block py-2 px-4 bg-lime-100 hover:bg-lime-200 rounded text-emerald-700 capitalize font-medium transition"
              >
                {pokemon.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-between items-center mt-10">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            disabled={page === 0}
            className="px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 disabled:bg-emerald-300 transition"
          >
            Previous
          </button>

          <span className="text-green-800 font-semibold text-lg">
            Page {page + 1}
          </span>

          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!data.next}
            className="px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 disabled:bg-emerald-300 transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;

