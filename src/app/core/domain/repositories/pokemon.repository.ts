import { Observable } from 'rxjs';
import { Pokemon } from '../entities/pokemon.entity';

export abstract class PokemonRepository {
  abstract getRandomPokemon(count: number): Observable<Pokemon[]>;
  abstract getPokemonById(id: number): Observable<Pokemon>;
}
