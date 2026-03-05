# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm 10+ installed

## Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start
```

The app will open at `http://localhost:4200`

## First Steps

1. Click **"Start Fusion"** button
2. Wait for 3 random Pokémon to be fetched from PokeAPI
3. View your unique fusion with:
   - Blended name
   - Combined types
   - Averaged stats
   - Signature moves
4. Click **"Re-Fuse"** to create a new fusion
5. Click **"Save Favorite"** to store it locally

## Project Structure

```
src/app/
├── core/
│   ├── domain/              # Business entities & interfaces
│   │   ├── entities/
│   │   │   ├── pokemon.entity.ts
│   │   │   └── fusion.entity.ts
│   │   └── repositories/
│   │       ├── pokemon.repository.ts
│   │       └── fusion.repository.ts
│   └── application/         # Use cases & services
│       ├── services/
│       │   └── fusion.service.ts
│       └── use-cases/
│           ├── fuse-pokemon.use-case.ts
│           └── manage-favorites.use-case.ts
├── infrastructure/          # External integrations
│   ├── api/
│   │   ├── pokeapi.service.ts
│   │   └── pokemon-repository.impl.ts
│   └── storage/
│       ├── local-storage.service.ts
│       └── fusion-repository.impl.ts
└── presentation/            # UI components
    ├── components/
    │   └── fusion-card/
    └── pages/
        └── fusion/
```

## Key Features Implemented

✅ Random Pokémon fetching (3 at a time)  
✅ Smart name fusion algorithm  
✅ Type merging (max 2 types)  
✅ Stats averaging  
✅ Re-fusion button  
✅ localStorage persistence  
✅ Favorites management  
✅ Clean architecture  
✅ TypeScript strict mode  

## Architecture Highlights

### Clean Architecture Layers
1. **Domain**: Pure business logic (entities, repository interfaces)
2. **Application**: Use cases orchestrating domain logic
3. **Infrastructure**: External services (API, storage)
4. **Presentation**: Angular components

### Design Patterns Used
- Repository Pattern
- Use Case Pattern
- Dependency Injection
- Observer Pattern (RxJS)

## How It Works

### Fusion Algorithm
```typescript
// Name: Takes syllables from each Pokémon
Pikachu + Charizard + Bulbasaur = "Pikarizaur"

// Types: Merges unique types (max 2)
[electric] + [fire, flying] + [grass, poison] = [electric, fire]

// Stats: Averages all stats
HP: (35 + 78 + 45) / 3 = 53
```

### Data Flow
```
User clicks "Start Fusion"
    ↓
FusionComponent calls FusePokemonUseCase
    ↓
Use case calls PokemonRepository.getRandomPokemon(3)
    ↓
Repository calls PokeApiService
    ↓
Service fetches from https://pokeapi.co/api/v2/pokemon/{id}
    ↓
FusionService.fusePokemon() creates fusion
    ↓
Component displays FusionCardComponent
```

## Customization Ideas

### Change Number of Pokémon
Edit `src/app/core/application/use-cases/fuse-pokemon.use-case.ts`:
```typescript
return this.pokemonRepository.getRandomPokemon(5); // Instead of 3
```

### Modify Naming Algorithm
Edit `src/app/core/application/services/fusion.service.ts`:
```typescript
private generateFusionName(pokemon: Pokemon[]): string {
  // Your custom logic here
}
```

### Add More Moves
Edit `fuseMoves()` in `fusion.service.ts`:
```typescript
private fuseMoves(pokemon: Pokemon[]): PokemonMove[] {
  return [
    { name: 'Fusion Blast', type: pokemon[0].types[0]?.name || 'normal' },
    { name: 'Triple Strike', type: pokemon[1].types[0]?.name || 'normal' },
    { name: 'Mega Combo', type: pokemon[2].types[0]?.name || 'normal' },
  ];
}
```

## Testing

```bash
# Run tests
npm test

# Build for production
npm run build
```

## Troubleshooting

### Port already in use
```bash
# Use different port
ng serve --port 4300
```

### API errors
- Check internet connection
- PokeAPI might be down (check https://pokeapi.co)
- Try refreshing the page

### localStorage not working
- Check browser privacy settings
- Ensure cookies/storage are enabled
- Try incognito mode to test

## Next Steps

1. **Add Firestore**: Replace localStorage with cloud storage
2. **Add Editor**: Allow manual stat/type editing
3. **Add Comparator**: Compare fusion with real Pokémon
4. **Add Animations**: Sprite animations during fusion
5. **Add Sharing**: Share fusions via URL

## Resources

- [Angular Docs](https://angular.dev)
- [PokeAPI Docs](https://pokeapi.co/docs/v2)
- [RxJS Guide](https://rxjs.dev/guide/overview)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

## Support

For issues or questions:
1. Check the README.md
2. Review AI_ASSISTANCE.md for architecture details
3. Inspect browser console for errors
4. Check Network tab for API failures

Happy Fusion! ⚡🔥💧
