import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FusedPokemon } from '../../../core/domain/entities/fusion.entity';

@Component({
  selector: 'app-fusion-card',
  imports: [CommonModule],
  template: `
    <div class="fusion-card">
      <div class="fusion-header">
        <h2>{{ fusion().name }}</h2>
        <div class="types">
          @for (type of fusion().types; track type.name) {
            <span class="type-badge" [attr.data-type]="type.name">
              {{ type.name }}
            </span>
          }
        </div>
      </div>

      <div class="fusion-sprite">
        <img [src]="fusion().sprite" [alt]="fusion().name" />
      </div>

      <div class="fusion-stats">
        <h3>Stats</h3>
        <div class="stat-grid">
          <div class="stat-item">
            <span class="stat-label">HP</span>
            <span class="stat-value">{{ fusion().stats.hp }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">ATK</span>
            <span class="stat-value">{{ fusion().stats.attack }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">DEF</span>
            <span class="stat-value">{{ fusion().stats.defense }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">SP.ATK</span>
            <span class="stat-value">{{ fusion().stats.specialAttack }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">SP.DEF</span>
            <span class="stat-value">{{ fusion().stats.specialDefense }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">SPD</span>
            <span class="stat-value">{{ fusion().stats.speed }}</span>
          </div>
        </div>
      </div>

      <div class="fusion-moves">
        <h3>Moves</h3>
        @for (move of fusion().moves; track move.name) {
          <div class="move-item">
            <span class="move-name">{{ move.name }}</span>
            <span class="move-type" [attr.data-type]="move.type">{{ move.type }}</span>
          </div>
        }
      </div>

      <div class="fusion-sources">
        <h4>Fused from:</h4>
        <div class="source-pokemon">
          @for (pokemon of fusion().sourcePokemon; track pokemon.id) {
            <span>{{ pokemon.name }}</span>
          }
        </div>
      </div>

      <div class="fusion-actions">
        <button class="btn btn-primary" (click)="onRefuse.emit()">
          Re-Fuse
        </button>
        <button class="btn btn-secondary" (click)="onSaveFavorite.emit()">
          Save Favorite
        </button>
      </div>
    </div>
  `,
  styles: [`
    .fusion-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 16px;
      padding: 24px;
      color: white;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      max-width: 400px;
      margin: 0 auto;
    }

    .fusion-header {
      text-align: center;
      margin-bottom: 20px;
    }

    .fusion-header h2 {
      margin: 0 0 12px 0;
      font-size: 28px;
      text-transform: capitalize;
    }

    .types {
      display: flex;
      gap: 8px;
      justify-content: center;
    }

    .type-badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      background: rgba(255, 255, 255, 0.2);
    }

    .fusion-sprite {
      text-align: center;
      margin: 20px 0;
    }

    .fusion-sprite img {
      width: 150px;
      height: 150px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
    }

    .fusion-stats h3,
    .fusion-moves h3 {
      margin: 16px 0 12px 0;
      font-size: 18px;
    }

    .stat-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

    .stat-item {
      background: rgba(255, 255, 255, 0.1);
      padding: 8px;
      border-radius: 8px;
      text-align: center;
    }

    .stat-label {
      display: block;
      font-size: 11px;
      opacity: 0.8;
      margin-bottom: 4px;
    }

    .stat-value {
      display: block;
      font-size: 18px;
      font-weight: 700;
    }

    .fusion-moves {
      margin-top: 16px;
    }

    .move-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255, 255, 255, 0.1);
      padding: 8px 12px;
      border-radius: 8px;
      margin-bottom: 8px;
    }

    .move-name {
      text-transform: capitalize;
    }

    .move-type {
      padding: 2px 8px;
      border-radius: 8px;
      font-size: 11px;
      background: rgba(255, 255, 255, 0.2);
    }

    .fusion-sources {
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
    }

    .fusion-sources h4 {
      margin: 0 0 8px 0;
      font-size: 14px;
      opacity: 0.8;
    }

    .source-pokemon {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .source-pokemon span {
      background: rgba(255, 255, 255, 0.15);
      padding: 4px 10px;
      border-radius: 8px;
      font-size: 13px;
      text-transform: capitalize;
    }

    .fusion-actions {
      display: flex;
      gap: 12px;
      margin-top: 20px;
    }

    .btn {
      flex: 1;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .btn:hover {
      transform: translateY(-2px);
    }

    .btn-primary {
      background: #ff6b6b;
      color: white;
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.9);
      color: #667eea;
    }
  `]
})
export class FusionCardComponent {
  fusion = input.required<FusedPokemon>();
  onRefuse = output<void>();
  onSaveFavorite = output<void>();
}
