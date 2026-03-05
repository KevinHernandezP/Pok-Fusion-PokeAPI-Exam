import { Pokemon, PokemonMove, PokemonStats, PokemonType } from './pokemon.entity';

export interface FusedPokemon {
  id: string;
  name: string;
  types: PokemonType[];
  stats: PokemonStats;
  moves: PokemonMove[];
  sprite: string;
  sourcePokemon: Pokemon[];
  createdAt: Date;
}
