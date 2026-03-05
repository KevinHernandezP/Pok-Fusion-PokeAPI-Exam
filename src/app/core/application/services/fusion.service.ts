import { Injectable } from '@angular/core';
import { FusedPokemon } from '../../domain/entities/fusion.entity';
import { Pokemon, PokemonMove, PokemonStats, PokemonType } from '../../domain/entities/pokemon.entity';

@Injectable({ providedIn: 'root' })
export class FusionService {
  fusePokemon(pokemon: Pokemon[]): FusedPokemon {
    if (pokemon.length !== 3) {
      throw new Error('Exactly 3 Pokémon are required for fusion');
    }

    return {
      id: this.generateFusionId(pokemon),
      name: this.generateFusionName(pokemon),
      types: this.fuseTypes(pokemon),
      stats: this.fuseStats(pokemon),
      moves: this.fuseMoves(pokemon),
      sprite: pokemon[0].sprite,
      sourcePokemon: pokemon,
      createdAt: new Date(),
    };
  }

  private generateFusionId(pokemon: Pokemon[]): string {
    return `fusion-${pokemon.map(p => p.id).join('-')}-${Date.now()}`;
  }

  private generateFusionName(pokemon: Pokemon[]): string {
    const [first, second, third] = pokemon.map(p => p.name);
    
    const prefix = first.slice(0, Math.ceil(first.length / 3));
    const middle = second.slice(
      Math.floor(second.length / 3),
      Math.ceil((second.length * 2) / 3)
    );
    const suffix = third.slice(Math.floor((third.length * 2) / 3));

    return this.capitalize(prefix + middle + suffix);
  }

  private fuseTypes(pokemon: Pokemon[]): PokemonType[] {
    const allTypes = pokemon.flatMap(p => p.types);
    const uniqueTypes = Array.from(
      new Map(allTypes.map(t => [t.name, t])).values()
    );
    
    return uniqueTypes.slice(0, 2);
  }

  private fuseStats(pokemon: Pokemon[]): PokemonStats {
    const avgStat = (key: keyof PokemonStats) =>
      Math.round(
        pokemon.reduce((sum, p) => sum + p.stats[key], 0) / pokemon.length
      );

    return {
      hp: avgStat('hp'),
      attack: avgStat('attack'),
      defense: avgStat('defense'),
      specialAttack: avgStat('specialAttack'),
      specialDefense: avgStat('specialDefense'),
      speed: avgStat('speed'),
    };
  }

  private fuseMoves(pokemon: Pokemon[]): PokemonMove[] {
    const movePool: PokemonMove[] = [
      { name: 'Fusion Blast', type: pokemon[0].types[0]?.name || 'normal' },
      { name: 'Triple Strike', type: pokemon[1].types[0]?.name || 'normal' },
    ];

    return movePool.slice(0, 2);
  }

  private capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
}
