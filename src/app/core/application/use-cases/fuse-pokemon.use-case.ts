import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { FusedPokemon } from '../../domain/entities/fusion.entity';
import { Pokemon } from '../../domain/entities/pokemon.entity';
import { PokemonRepository } from '../../domain/repositories/pokemon.repository';
import { FusionService } from '../services/fusion.service';

@Injectable({ providedIn: 'root' })
export class FusePokemonUseCase {
  private readonly pokemonRepository = inject(PokemonRepository);
  private readonly fusionService = inject(FusionService);

  execute(): Observable<FusedPokemon> {
    return this.pokemonRepository.getRandomPokemon(3).pipe(
      map((pokemon: Pokemon[]) => this.fusionService.fusePokemon(pokemon))
    );
  }
}
