import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PokeList } from './models/poke-list.model';

// servicio para obtener la lista de pokemones por medio de la api
@Injectable({
  providedIn: 'root'
})
export class PokeService {
  readonly #pokeUrl = 'https://pokeapi.co/api/v2';

  getPokeList(): HttpResourceRef<PokeList | undefined> {
    return httpResource<PokeList>(() => '${this.#pokeUrl}/pokemon?limit=151');
  }
}
