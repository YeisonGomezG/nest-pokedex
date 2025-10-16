import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { Axios } from 'axios';
import { Pokemon } from './interfaces/PokemonInterfaces';


@Injectable()
export class SeedService {
private readonly axios: AxiosInstance = axios;
  async executeSeed() {
    const { data } =  await this.axios.get<Pokemon>('https://pokeapi.co/api/v2/pokemon?limit=10');
    const pokemons = data.results.map( ({ name, url }) => {
      const segments = url.split('/');
      const numero: number = +segments[segments.length - 2];
      return { name: name.toUpperCase(), numero }
    } );
    return pokemons;
  }
}
