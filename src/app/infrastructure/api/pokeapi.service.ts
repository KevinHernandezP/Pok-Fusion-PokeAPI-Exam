import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { Pokemon, PokemonStats } from '../../core/domain/entities/pokemon.entity';

interface PokeApiPokemon {
  id: number;
  name: string;
  types: Array<{ type: { name: string }; slot: number }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
  sprites: { front_default: string };
}

@Injectable({ providedIn: 'root' })
export class PokeApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://pokeapi.co/api/v2';
  private readonly maxPokemonId = 898;

  getRandomPokemon(count: number): Observable<Pokemon[]> {
    const ids = this.generateRandomIds(count);
    const requests = ids.map(id => this.getPokemonById(id));
    return forkJoin(requests);
  }

  getPokemonById(id: number): Observable<Pokemon> {
    return this.http
      .get<PokeApiPokemon>(`${this.baseUrl}/pokemon/${id}`)
      .pipe(map(data => this.mapToPokemon(data)));
  }

  private generateRandomIds(count: number): number[] {
    const ids = new Set<number>();
    while (ids.size < count) {
      ids.add(Math.floor(Math.random() * this.maxPokemonId) + 1);
    }
    return Array.from(ids);
  }

  private mapToPokemon(data: PokeApiPokemon): Pokemon {
    return {
      id: data.id,
      name: data.name,
      types: data.types.map(t => ({
        name: t.type.name,
        slot: t.slot,
      })),
      stats: this.mapStats(data.stats),
      sprite: data.sprites.front_default,
    };
  }

  private mapStats(stats: PokeApiPokemon['stats']): PokemonStats {
    const statMap = new Map(stats.map(s => [s.stat.name, s.base_stat]));
    
    return {
      hp: statMap.get('hp') || 0,
      attack: statMap.get('attack') || 0,
      defense: statMap.get('defense') || 0,
      specialAttack: statMap.get('special-attack') || 0,
      specialDefense: statMap.get('special-defense') || 0,
      speed: statMap.get('speed') || 0,
    };
  }
}
