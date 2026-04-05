# Boot.dev Pokedex

A small command-line Pokedex built with TypeScript as part of the [Boot.dev](https://boot.dev) curriculum. It talks to the public [PokéAPI](https://pokeapi.co/) over HTTP, caches responses on disk, and runs as an interactive REPL.

## Requirements

- **Node.js** 22.x (see `.nvmrc` — use `nvm use` if you use nvm)

## Setup

```bash
npm install
```

## Usage

Build and start the REPL:

```bash
npm run dev
```

Or build once, then run:

```bash
npm run build
npm start
```

At the `>` prompt, type a command and press Enter. Arguments are separated by spaces; input is normalized to lowercase.

## Commands

| Command | Description |
|--------|-------------|
| `help` | List all commands |
| `exit` | Quit the program |
| `map` | Show the next page of location areas |
| `mapb` | Show the previous page of location areas |
| `explore <area>` | List Pokémon found in that location area |
| `catch <name>` | Try to catch a Pokémon (chance based on stats) |
| `inspect <name>` | Show details for a Pokémon you caught |
| `pokedex` | List every Pokémon you have caught |

## Tests

```bash
npm test
```

Uses [Vitest](https://vitest.dev/).

## License

ISC
