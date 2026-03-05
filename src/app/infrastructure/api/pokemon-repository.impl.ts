import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pokemon } from '../../core/domain/entities/pokemon.entity';
import { PokemonRepository } from '../../core/domain/repositories/pokemon.repository';
import { PokeApiService } from './pokeapi.service';

@Injectable({ providedIn: 'root' })
export class PokemonRepositoryImpl extends PokemonRepository {
  private readonly pokeApiService = inject(PokeApiService);

  getRandomPokemon(count: number): Observable<Pokemon[]> {
    return this.pokeApiService.getRandomPokemon(count);
  }

  getPokemonById(id: number): Observable<Pokemon> {
    return this.pokeApiService.getPokemonById(id);
  }
}
