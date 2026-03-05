import { Observable } from 'rxjs';
import { FusedPokemon } from '../entities/fusion.entity';

export abstract class FusionRepository {
  abstract saveFavorite(fusion: FusedPokemon): Observable<void>;
  abstract getFavorites(): Observable<FusedPokemon[]>;
  abstract removeFavorite(id: string): Observable<void>;
}
