import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { isValidObjectId, Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';
import { PaginationDto } from 'src/common/DTO/pagination.dto';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ){}
  async create(createPokemonDto: CreatePokemonDto) {
    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
    return pokemon;
    } catch (error) {
      console.log(error.code);
      if(error.code === 11000){
        throw new BadRequestException(`Pokemon exists in db ${JSON.stringify(error.keyValue)}`);
      }
      throw new InternalServerErrorException('Error creating Pokemon');
    }
    
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    return await this.pokemonModel.find()
    .limit(limit)
    .skip(offset)
    .sort({ numero: 1 })
  }

   async findOne(id: string) {
    let pokemon: Pokemon | null = null;
    if(!isNaN(+id)){
      pokemon = await this.pokemonModel.findOne({ numero: id });
    } 

    if(!pokemon && isValidObjectId(id)){
      pokemon = await this.pokemonModel.findById(id);
    }

    if(!pokemon){
      pokemon = await this.pokemonModel.findOne({ name: id.toUpperCase().trim() });
    }
    if (!pokemon) {
      throw new BadRequestException(`Pokemon not found with id: ${id}`);
    }

    return pokemon;
    }

 async update(id: string, updatePokemonDto: UpdatePokemonDto) {
  try {
    const pokemon = await this.findOne(id);
    if (updatePokemonDto.name)
      updatePokemonDto.name = updatePokemonDto.name.toUpperCase();
    await pokemon.updateOne(updatePokemonDto, { new: true });
    return { ...pokemon.toJSON(), ...updatePokemonDto };
  } catch (error) {
    if (error.code === 11000) {
      throw new BadRequestException(`Pokemon exists in db ${JSON.stringify(error.keyValue)}`);
    }
  }
}

  async remove(id: string) {
    const pokemon = await this.pokemonModel.findByIdAndDelete(id);
    if (!pokemon) {
      throw new BadRequestException(`Pokemon not found with id: ${id}`);
    }
    return pokemon;
  }
  async removeAll() {
    await this.pokemonModel.deleteMany({});
  }
}
