import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export default function PokemonDetails() {
  const { pokemonName } = useParams();

  const fetchPokemon = async (name) => {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    return response.data;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ['pokemon', pokemonName],
    queryFn: () => fetchPokemon(pokemonName),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong!</p>;

  return (
    <div className="max-w-md mx-auto mt-10 p-4 text-center bg-white shadow rounded">
      <h1 className="text-3xl capitalize font-bold mb-4">{data.name}</h1>
      <img
        src={data.sprites.front_default}
        alt={data.name}
        className="mx-auto mb-4 w-40 h-40 object-contain"
      />
      <p className="text-lg">Height: {data.height}</p>
      <p className="text-lg">Weight: {data.weight}</p>
    </div>
  );
}
