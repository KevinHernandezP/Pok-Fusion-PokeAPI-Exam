import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FusionCardComponent } from '../../components/fusion-card/fusion-card.component';
import { FusePokemonUseCase } from '../../../core/application/use-cases/fuse-pokemon.use-case';
import { ManageFavoritesUseCase } from '../../../core/application/use-cases/manage-favorites.use-case';
import { FusedPokemon } from '../../../core/domain/entities/fusion.entity';

@Component({
  selector: 'app-fusion',
  imports: [CommonModule, FusionCardComponent],
  template: `
    <div class="fusion-page">
      <header class="header">
        <h1>⚡ Pokémon Fusion Lab ⚡</h1>
        <p>Combine 3 random Pokémon to create something legendary!</p>
      </header>

      @if (loading()) {
        <div class="loading">
          <div class="spinner"></div>
          <p>Fusing Pokémon...</p>
        </div>
      }

      @if (error()) {
        <div class="error">
          <p>{{ error() }}</p>
          <button class="btn btn-primary" (click)="createFusion()">Try Again</button>
        </div>
      }

      @if (currentFusion() && !loading()) {
        <app-fusion-card
          [fusion]="currentFusion()!"
          (onRefuse)="createFusion()"
          (onSaveFavorite)="saveFavorite()"
        />
      }

      @if (!currentFusion() && !loading() && !error()) {
        <div class="start-screen">
          <button class="btn btn-large" (click)="createFusion()">
            Start Fusion
          </button>
        </div>
      }

      @if (favorites().length > 0) {
        <section class="favorites">
          <h2>Your Favorites</h2>
          <div class="favorites-grid">
            @for (fav of favorites(); track fav.id) {
              <div class="favorite-item">
                <img [src]="fav.sprite" [alt]="fav.name" />
                <h3>{{ fav.name }}</h3>
                <button class="btn-remove" (click)="removeFavorite(fav.id)">×</button>
              </div>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [`
    .fusion-page {
      min-height: 100vh;
      background: linear-gradient(to bottom, #1a1a2e, #16213e);
      padding: 40px 20px;
    }

    .header {
      text-align: center;
      color: white;
      margin-bottom: 40px;
    }

    .header h1 {
      font-size: 42px;
      margin: 0 0 12px 0;
    }

    .header p {
      font-size: 18px;
      opacity: 0.8;
    }

    .loading {
      text-align: center;
      color: white;
      padding: 60px 20px;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(255, 255, 255, 0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error {
      text-align: center;
      color: #ff6b6b;
      padding: 40px 20px;
    }

    .start-screen {
      text-align: center;
      padding: 60px 20px;
    }

    .btn-large {
      padding: 20px 40px;
      font-size: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 700;
      transition: transform 0.2s;
    }

    .btn-large:hover {
      transform: scale(1.05);
    }

    .favorites {
      margin-top: 60px;
      max-width: 1200px;
      margin-left: auto;
      margin-right: auto;
    }

    .favorites h2 {
      color: white;
      text-align: center;
      margin-bottom: 30px;
    }

    .favorites-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 20px;
    }

    .favorite-item {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 16px;
      text-align: center;
      position: relative;
      color: white;
    }

    .favorite-item img {
      width: 100px;
      height: 100px;
    }

    .favorite-item h3 {
      margin: 8px 0 0 0;
      font-size: 16px;
      text-transform: capitalize;
    }

    .btn-remove {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(255, 107, 107, 0.9);
      color: white;
      border: none;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      cursor: pointer;
      font-size: 20px;
      line-height: 1;
    }
  `]
})
export class FusionComponent {
  private readonly fusePokemonUseCase = inject(FusePokemonUseCase);
  private readonly manageFavoritesUseCase = inject(ManageFavoritesUseCase);

  currentFusion = signal<FusedPokemon | null>(null);
  favorites = signal<FusedPokemon[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadFavorites();
  }

  createFusion() {
    this.loading.set(true);
    this.error.set(null);

    this.fusePokemonUseCase.execute().subscribe({
      next: (fusion) => {
        this.currentFusion.set(fusion);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to create fusion. Please try again.');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  saveFavorite() {
    const fusion = this.currentFusion();
    if (!fusion) return;

    this.manageFavoritesUseCase.saveFavorite(fusion).subscribe({
      next: () => this.loadFavorites(),
      error: (err) => console.error('Failed to save favorite:', err)
    });
  }

  removeFavorite(id: string) {
    this.manageFavoritesUseCase.removeFavorite(id).subscribe({
      next: () => this.loadFavorites(),
      error: (err) => console.error('Failed to remove favorite:', err)
    });
  }

  private loadFavorites() {
    this.manageFavoritesUseCase.getFavorites().subscribe({
      next: (favorites) => this.favorites.set(favorites),
      error: (err) => console.error('Failed to load favorites:', err)
    });
  }
}
