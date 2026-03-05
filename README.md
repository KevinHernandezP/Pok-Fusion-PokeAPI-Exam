# 🔥 Pokémon Fusion Lab

A modern Angular application that fuses 3 random Pokémon to create unique hybrid creatures!

## ✨ Features

- **Random Fusion**: Combines 3 random Pokémon from PokeAPI
- **Smart Naming**: AI-powered fusion name generation using syllable blending
- **Stats Averaging**: Calculates balanced stats from source Pokémon
- **Type Fusion**: Intelligently merges types (max 2)
- **Re-Fusion**: Generate new fusions with one click
- **Favorites**: Save your best creations to localStorage
- **Clean Architecture**: Domain-driven design with clear separation of concerns

## 🏗️ Architecture

```
src/app/
├── core/
│   ├── domain/
│   │   ├── entities/          # Business entities (Pokemon, FusedPokemon)
│   │   └── repositories/      # Repository interfaces
│   └── application/
│       ├── services/          # Business logic (FusionService)
│       └── use-cases/         # Application use cases
├── infrastructure/
│   ├── api/                   # PokeAPI integration
│   └── storage/               # localStorage implementation
└── presentation/
    ├── components/            # UI components
    └── pages/                 # Page components
```

### Clean Architecture Principles

- **Domain Layer**: Pure business logic, no framework dependencies
- **Application Layer**: Use cases orchestrate domain logic
- **Infrastructure Layer**: External services (API, storage)
- **Presentation Layer**: Angular components, UI logic

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

Visit `http://localhost:4200`

## 🎮 How It Works

1. Click "Start Fusion" to fetch 3 random Pokémon
2. The app generates a unique fusion with:
   - Blended name from all 3 Pokémon
   - Merged types (up to 2 unique types)
   - Averaged stats
   - 2 signature moves
3. Click "Re-Fuse" for a new combination
4. Save favorites to localStorage

## 🤖 AI-Assisted Development

This project leveraged AI assistance for:

- **Naming Algorithm**: Syllable-based fusion name generation
- **Architecture Design**: Clean architecture structure and patterns
- **Service Scaffolding**: Repository pattern implementation
- **Type Safety**: TypeScript interfaces and strict typing

## 🛠️ Tech Stack

- Angular 21 (standalone components)
- TypeScript (strict mode)
- RxJS for reactive programming
- PokeAPI for Pokémon data
- localStorage for persistence
- SCSS for styling

## 📦 Project Structure

- **Entities**: Immutable data models
- **Repositories**: Abstract data access
- **Use Cases**: Single-responsibility application logic
- **Services**: Reusable business logic
- **Components**: Presentational UI elements

## 🎨 Code Quality

- Clean Code principles
- SOLID principles
- Dependency Injection
- Repository pattern
- Use Case pattern
- Reactive programming with RxJS

## 📝 License

MIT


## 🤖 Use of AI

AI tools were used as a development assistant, not as a full solution generator.

Key uses:

• Architecture ideation

AI helped explore possible Angular architectures (feature-based vs layered).

• Service scaffolding

Initial versions of services and models were generated and then manually refined.

• Naming algorithm

AI helped design the syllable-blending logic used to generate fusion names.

• Code review assistance

AI suggestions were used to improve TypeScript typing and reduce duplication.


## ⚙️ Technical Decisions

1️⃣ Standalone Angular components

Improves modularity and removes unnecessary Angular modules.

2️⃣ Layered architecture

Separates domain logic from UI and infrastructure.

3️⃣ Repository pattern

Abstracts external data sources (PokeAPI, storage).

4️⃣ TypeScript strict mode

Ensures type safety and reduces runtime errors.

5️⃣ Reactive data flow with RxJS

Handles API calls and async data efficiently.



## 📈 Scalability & Maintainability

The architecture supports growth by:

Isolating domain logic from frameworks

Allowing easy migration from localStorage to Firestore

Supporting additional features like:

user authentication

fusion history

multiplayer fusion comparison

Components remain reusable and testable.


## 🔐 Security & Validation

Security considerations:

No API keys stored in the repository

PokeAPI is public

Input validation for Pokémon names

Sanitized data from external API

Favorites stored locally (no sensitive data)

If Firestore were added:

Security rules would restrict write operations to authenticated users.


## 🔮 Next Steps

Future enhancements:

Firestore persistence

Fusion history

Pokémon comparison tool

Visual sprite fusion

Advanced naming algorithm

Pokémon search



## 🧪 Evaluation Criteria

This project focuses on:

Clean Angular architecture

Maintainable TypeScript code

Clear UI states

Accessibility basics

Proper documentation