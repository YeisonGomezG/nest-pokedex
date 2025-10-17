import { Injectable } from '@nestjs/common';
import { Pokemon } from './interfaces/PokemonInterfaces';
import { PokemonService } from 'src/pokemon/pokemon.service';
import { HttpAdapterImplementation } from 'src/common/adapters/http-adapter';


@Injectable()
export class SeedService {
private readonly pokemonService: PokemonService;
  constructor(pokemonService: PokemonService, private readonly httpAdapter:HttpAdapterImplementation) {
    this.pokemonService = pokemonService;
    this.httpAdapter = httpAdapter;

  }
  async executeSeed() {
    await this.pokemonService.removeAll();
    const data = await this.httpAdapter.get<Pokemon>('https://pokeapi.co/api/v2/pokemon?limit=650');
    const pokemons = data.results.map( async ({ name, url }) => {
      const segments = url.split('/');
      const numero: number = +segments[segments.length - 2];
      await  this.pokemonService.create({
        name: name.toUpperCase(),
        numero
      });
    } );
    return "seed execute";
  }
}
