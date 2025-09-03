import { PokeResult } from "./poke-result.model";

export interface PokeList { 
    count: number;
    nex: string;
    previous: String;
    results: PokeResult[];
}