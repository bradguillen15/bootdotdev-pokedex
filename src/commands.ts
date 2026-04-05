import { State } from "./state.js";

export async function commandExit(state: State): Promise<void> {
  console.log('Closing the Pokedex... Goodbye!');
  state.rl.close();
  process.exit(0);
}

export async function commandHelp(state: State): Promise<void> {
  console.log('Welcome to the Pokedex!');
  console.log('Usage:');

  const commands = state.commands;

  Object.keys(commands).forEach(command => {
    console.log(`${command} - ${commands[command].description}`);
  });
}

export async function commandMap(state: State): Promise<void> {
  if (!state.nextLocationsURL) {
    console.log("You're at the end of the map!");
    return;
  }

  try {
    const data = await state.pokeapi.fetchLocations(state.nextLocationsURL);

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const area of data.results) {
      console.log(area.name);
    }
  } catch (error) {
    console.log(`Error fetching map locations: ${error}`);
  }
}

export async function commandMapb(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("You're on the first page");
    return;
  }

  try {
    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const area of data.results) {
      console.log(area.name);
    }
  } catch (error) {
    console.log(`Error fetching map locations: ${error}`);
  }
}

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area to explore.");
    return;
  }

  const locationName = args[0];
  console.log(`Exploring ${locationName}...`);

  try {
    const location = await state.pokeapi.fetchLocation(locationName);
    console.log('Found Pokemon:');
    for (const encounter of location.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (error) {
    console.log(`Error exploring location: ${error}`);
  }
}

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name to catch.");
    return;
  }

  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
    
    // Simple catch mechanism: if random roll is lower than an arbitrary threshold (e.g. 40), it's caught.
    const chance = Math.floor(Math.random() * pokemon.base_experience);
    
    if (chance < 40) {
      console.log(`${pokemonName} was caught!`);
      console.log('You may now inspect it with the inspect command.');
      state.pokedex[pokemonName] = pokemon;
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (error) {
    console.log(`Error catching Pokemon: ${error}`);
  }
}

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name to inspect.");
    return;
  }

  const pokemonName = args[0];
  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log('you have not caught that pokemon');
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  console.log(`Stats:`);
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }
  console.log(`Types:`);
  for (const type of pokemon.types) {
    console.log(`  - ${type.type.name}`);
  }
}

export async function commandPokedex(state: State, ...args: string[]): Promise<void> {
  console.log('Your Pokedex:');
  
  const caughtPokemon = Object.keys(state.pokedex);
  
  for (const pokemonName of caughtPokemon) {
    console.log(` - ${pokemonName}`);
  }
}
