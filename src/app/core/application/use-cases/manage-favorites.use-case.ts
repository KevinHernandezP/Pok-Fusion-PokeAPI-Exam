import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FusedPokemon } from '../../domain/entities/fusion.entity';
import { FusionRepository } from '../../domain/repositories/fusion.repository';

@Injectable({ providedIn: 'root' })
export class ManageFavoritesUseCase {
  private readonly fusionRepository = inject(FusionRepository);

  saveFavorite(fusion: FusedPokemon): Observable<void> {
    return this.fusionRepository.saveFavorite(fusion);
  }

  getFavorites(): Observable<FusedPokemon[]> {
    return this.fusionRepository.getFavorites();
  }

  removeFavorite(id: string): Observable<void> {
    return this.fusionRepository.removeFavorite(id);
  }
}
