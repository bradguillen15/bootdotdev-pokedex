import { createInterface, type Interface } from "readline";
import { commandHelp, commandExit, commandMap, commandMapb, commandExplore, commandCatch, commandInspect, commandPokedex } from "./commands.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokeapi: PokeAPI;
  pokedex: Record<string, Pokemon>;
};

export type Callback = (state: State, ...args: string[]) => Promise<void>;

export type CLICommand = {
  name: string;
  description: string;
  callback: Callback;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> ',
  });

  const commands: Record<string, CLICommand> = {
    help: {
      name: 'help',
      description: 'Displays a help message',
      callback: commandHelp,
    },
    exit: {
      name: 'exit',
      description: 'Exits the Pokedex',
      callback: commandExit,
    },
    map: {
      name: 'map',
      description: 'Displays the next 20 location areas in the Pokemon world',
      callback: commandMap,
    },
    mapb: {
      name: 'mapb',
      description: 'Displays the previous 20 location areas in the Pokemon world',
      callback: commandMapb,
    },
    explore: {
      name: 'explore',
      description: 'Explores a location area for Pokemon. Usage: explore <location_name>',
      callback: commandExplore,
    },
    catch: {
      name: 'catch',
      description: 'Attempt to catch a Pokemon and add it to your Pokedex',
      callback: commandCatch,
    },
    inspect: {
      name: 'inspect',
      description: 'Inspect a Pokemon you have caught',
      callback: commandInspect,
    },
    pokedex: {
      name: 'pokedex',
      description: 'Check all the Pokemon you have caught',
      callback: commandPokedex,
    },
  };

  return {
    rl,
    commands,
    nextLocationsURL: 'https://pokeapi.co/api/v2/location-area/',
    prevLocationsURL: null,
    pokeapi: new PokeAPI(),
    pokedex: {},
  };
}