import { inject, Injectable } from '@angular/core';
import { map, Observable, switchMap } from 'rxjs';
import { FusedPokemon } from '../../core/domain/entities/fusion.entity';
import { FusionRepository } from '../../core/domain/repositories/fusion.repository';
import { LocalStorageService } from './local-storage.service';

@Injectable({ providedIn: 'root' })
export class FusionRepositoryImpl extends FusionRepository {
  private readonly storage = inject(LocalStorageService);
  private readonly storageKey = 'pokemon-fusion-favorites';

  saveFavorite(fusion: FusedPokemon): Observable<void> {
    return this.getFavorites().pipe(
      switchMap(favorites => {
        const updated = [...favorites, fusion];
        return this.storage.setItem(this.storageKey, updated);
      })
    );
  }

  getFavorites(): Observable<FusedPokemon[]> {
    return this.storage.getItem<FusedPokemon[]>(this.storageKey).pipe(
      map(favorites => favorites || [])
    );
  }

  removeFavorite(id: string): Observable<void> {
    return this.getFavorites().pipe(
      switchMap(favorites => {
        const updated = favorites.filter(f => f.id !== id);
        return this.storage.setItem(this.storageKey, updated);
      })
    );
  }
}
