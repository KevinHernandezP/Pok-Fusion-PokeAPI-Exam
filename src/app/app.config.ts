import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';
import { PokemonRepository } from './core/domain/repositories/pokemon.repository';
import { PokemonRepositoryImpl } from './infrastructure/api/pokemon-repository.impl';
import { FusionRepository } from './core/domain/repositories/fusion.repository';
import { FusionRepositoryImpl } from './infrastructure/storage/fusion-repository.impl';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withFetch()),
    { provide: PokemonRepository, useClass: PokemonRepositoryImpl },
    { provide: FusionRepository, useClass: FusionRepositoryImpl },
  ]
};
