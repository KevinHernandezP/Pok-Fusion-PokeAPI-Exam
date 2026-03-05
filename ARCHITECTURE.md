# 🏗️ Architecture Documentation

## Clean Architecture Overview

This project follows Clean Architecture principles with clear separation of concerns across four layers.

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                       │
│  ┌────────────────────┐         ┌─────────────────────┐    │
│  │  FusionComponent   │────────▶│  FusionCardComponent│    │
│  │   (Smart/Page)     │         │   (Presentational)  │    │
│  └────────┬───────────┘         └─────────────────────┘    │
│           │                                                  │
└───────────┼──────────────────────────────────────────────────┘
            │
            ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
│  ┌──────────────────────┐    ┌──────────────────────────┐  │
│  │ FusePokemonUseCase   │    │ ManageFavoritesUseCase   │  │
│  └──────────┬───────────┘    └──────────┬───────────────┘  │
│             │                            │                   │
│             │         ┌──────────────────┘                   │
│             │         │                                      │
│             │    ┌────▼──────────┐                          │
│             │    │ FusionService │                          │
│             │    └───────────────┘                          │
│             │                                                │
└─────────────┼────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────────────┐
│                      DOMAIN LAYER                            │
│  ┌──────────────────┐         ┌──────────────────────┐     │
│  │ PokemonRepository│         │  FusionRepository    │     │
│  │   (Interface)    │         │    (Interface)       │     │
│  └──────────────────┘         └──────────────────────┘     │
│                                                              │
│  ┌──────────────────┐         ┌──────────────────────┐     │
│  │  Pokemon Entity  │         │ FusedPokemon Entity  │     │
│  └──────────────────┘         └──────────────────────┘     │
└──────────────┬───────────────────────┬───────────────────────┘
               │                       │
               ▼                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE LAYER                       │
│  ┌─────────────────────┐    ┌──────────────────────────┐   │
│  │PokemonRepositoryImpl│    │ FusionRepositoryImpl     │   │
│  └──────────┬──────────┘    └──────────┬───────────────┘   │
│             │                           │                    │
│        ┌────▼────────┐         ┌───────▼──────────┐        │
│        │PokeApiService│         │LocalStorageService│        │
│        └─────────────┘         └──────────────────┘        │
│             │                           │                    │
└─────────────┼───────────────────────────┼────────────────────┘
              │                           │
              ▼                           ▼
        [PokeAPI.co]              [Browser localStorage]
```

## Layer Responsibilities

### 1. Domain Layer (Core Business Logic)
**Location**: `src/app/core/domain/`

**Purpose**: Contains pure business logic with no framework dependencies

**Components**:
- **Entities**: Data models representing business concepts
  - `Pokemon`: Base Pokémon data structure
  - `FusedPokemon`: Fusion result with metadata
  - `PokemonStats`, `PokemonType`, `PokemonMove`: Supporting types

- **Repositories**: Abstract interfaces defining data operations
  - `PokemonRepository`: Contract for fetching Pokémon
  - `FusionRepository`: Contract for managing favorites

**Rules**:
- No Angular imports
- No external dependencies
- Pure TypeScript interfaces and types
- Framework-agnostic

### 2. Application Layer (Use Cases)
**Location**: `src/app/core/application/`

**Purpose**: Orchestrates domain logic and coordinates between layers

**Components**:
- **Use Cases**: Single-purpose application workflows
  - `FusePokemonUseCase`: Fetches 3 Pokémon and creates fusion
  - `ManageFavoritesUseCase`: Handles favorite operations

- **Services**: Reusable business logic
  - `FusionService`: Implements fusion algorithms
    - Name generation
    - Type merging
    - Stats averaging
    - Move creation

**Rules**:
- Depends on domain interfaces
- No UI logic
- No direct external service calls
- Uses dependency injection

### 3. Infrastructure Layer (External Services)
**Location**: `src/app/infrastructure/`

**Purpose**: Implements domain interfaces with concrete external services

**Components**:
- **API Adapters**:
  - `PokeApiService`: HTTP client for PokeAPI
  - `PokemonRepositoryImpl`: Implements `PokemonRepository`

- **Storage Adapters**:
  - `LocalStorageService`: Browser storage wrapper
  - `FusionRepositoryImpl`: Implements `FusionRepository`

**Rules**:
- Implements domain repository interfaces
- Handles external communication
- Maps external data to domain entities
- Manages errors and retries

### 4. Presentation Layer (UI)
**Location**: `src/app/presentation/`

**Purpose**: User interface and interaction logic

**Components**:
- **Pages** (Smart Components):
  - `FusionComponent`: Main page with state management
    - Calls use cases
    - Manages loading/error states
    - Handles user interactions

- **Components** (Presentational):
  - `FusionCardComponent`: Displays fusion data
    - Receives data via inputs
    - Emits events via outputs
    - No business logic

**Rules**:
- Only layer that imports Angular UI modules
- Smart components call use cases
- Presentational components are pure
- Uses signals for reactivity

## Data Flow

### Creating a Fusion

```
1. User Action
   └─▶ FusionComponent.createFusion()

2. Use Case Execution
   └─▶ FusePokemonUseCase.execute()
       └─▶ PokemonRepository.getRandomPokemon(3)

3. Infrastructure Call
   └─▶ PokemonRepositoryImpl.getRandomPokemon()
       └─▶ PokeApiService.getRandomPokemon()
           └─▶ HTTP GET to PokeAPI

4. Data Mapping
   └─▶ PokeApiService maps API response to Pokemon entities

5. Fusion Logic
   └─▶ FusionService.fusePokemon(pokemon[])
       ├─▶ generateFusionName()
       ├─▶ fuseTypes()
       ├─▶ fuseStats()
       └─▶ fuseMoves()

6. UI Update
   └─▶ FusionComponent receives FusedPokemon
       └─▶ Updates signal
           └─▶ FusionCardComponent renders
```

### Saving a Favorite

```
1. User Action
   └─▶ FusionCardComponent emits onSaveFavorite

2. Parent Handler
   └─▶ FusionComponent.saveFavorite()

3. Use Case Execution
   └─▶ ManageFavoritesUseCase.saveFavorite(fusion)
       └─▶ FusionRepository.saveFavorite()

4. Infrastructure Call
   └─▶ FusionRepositoryImpl.saveFavorite()
       ├─▶ Get existing favorites
       ├─▶ Add new fusion
       └─▶ LocalStorageService.setItem()

5. UI Update
   └─▶ FusionComponent.loadFavorites()
       └─▶ Updates favorites signal
```

## Dependency Rules

```
Presentation ──▶ Application ──▶ Domain ◀── Infrastructure
     │                                           │
     └───────────────────────────────────────────┘
              (via Dependency Injection)
```

**Key Principle**: Dependencies point inward
- Presentation depends on Application
- Application depends on Domain
- Infrastructure depends on Domain
- Domain depends on nothing

## Dependency Injection Configuration

**File**: `src/app/app.config.ts`

```typescript
providers: [
  // Abstract → Concrete mapping
  { provide: PokemonRepository, useClass: PokemonRepositoryImpl },
  { provide: FusionRepository, useClass: FusionRepositoryImpl },
]
```

**Benefits**:
- Easy to swap implementations
- Testable (inject mocks)
- Loose coupling

## Design Patterns

### 1. Repository Pattern
**Purpose**: Abstract data access

```typescript
// Domain defines interface
abstract class PokemonRepository {
  abstract getRandomPokemon(count: number): Observable<Pokemon[]>;
}

// Infrastructure implements
class PokemonRepositoryImpl extends PokemonRepository {
  getRandomPokemon(count: number): Observable<Pokemon[]> {
    return this.pokeApiService.getRandomPokemon(count);
  }
}
```

### 2. Use Case Pattern
**Purpose**: Single-responsibility application logic

```typescript
class FusePokemonUseCase {
  execute(): Observable<FusedPokemon> {
    return this.pokemonRepository.getRandomPokemon(3).pipe(
      map(pokemon => this.fusionService.fusePokemon(pokemon))
    );
  }
}
```

### 3. Observer Pattern (RxJS)
**Purpose**: Reactive data streams

```typescript
this.fusePokemonUseCase.execute().subscribe({
  next: (fusion) => this.currentFusion.set(fusion),
  error: (err) => this.error.set(err.message)
});
```

### 4. Strategy Pattern
**Purpose**: Interchangeable algorithms

```typescript
// Easy to swap localStorage for Firestore
{ provide: FusionRepository, useClass: FirestoreFusionRepository }
```

## Testing Strategy

### Unit Tests
- **Domain**: Test entities and interfaces
- **Application**: Test use cases and services in isolation
- **Infrastructure**: Mock external services
- **Presentation**: Test component logic

### Integration Tests
- Test use case → repository → service flow
- Mock HTTP calls

### E2E Tests
- Test complete user workflows
- Real API calls (or mocked API)

## Benefits of This Architecture

1. **Testability**: Each layer can be tested independently
2. **Maintainability**: Clear separation of concerns
3. **Flexibility**: Easy to swap implementations
4. **Scalability**: Add features without breaking existing code
5. **Framework Independence**: Domain logic works with any framework
6. **Team Collaboration**: Different teams can work on different layers

## Migration Paths

### Switch to Firestore
1. Create `FirestoreFusionRepository implements FusionRepository`
2. Update provider in `app.config.ts`
3. No changes needed in other layers

### Add GraphQL
1. Create `GraphQLPokemonRepository implements PokemonRepository`
2. Update provider
3. Domain and application layers unchanged

### Switch to React
1. Keep domain and application layers
2. Rewrite presentation layer in React
3. Update infrastructure DI mechanism

## File Organization

```
src/app/
├── core/
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── pokemon.entity.ts
│   │   │   └── fusion.entity.ts
│   │   └── repositories/
│   │       ├── pokemon.repository.ts
│   │       └── fusion.repository.ts
│   └── application/
│       ├── services/
│       │   └── fusion.service.ts
│       └── use-cases/
│           ├── fuse-pokemon.use-case.ts
│           └── manage-favorites.use-case.ts
├── infrastructure/
│   ├── api/
│   │   ├── pokeapi.service.ts
│   │   └── pokemon-repository.impl.ts
│   └── storage/
│       ├── local-storage.service.ts
│       └── fusion-repository.impl.ts
└── presentation/
    ├── components/
    │   └── fusion-card/
    │       └── fusion-card.component.ts
    └── pages/
        └── fusion/
            └── fusion.component.ts
```

## Conclusion

This architecture provides:
- Clear boundaries between layers
- Easy testing and maintenance
- Flexibility to change implementations
- Framework-independent business logic
- Scalable structure for growth

The investment in proper architecture pays off as the application grows and requirements change.
