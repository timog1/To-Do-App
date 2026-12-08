import {LinkDTO} from "./ReturnDTO.js";


export class GeneralResponseDTO<T> {

    constructor(
        public readonly responseBody: T,
        public readonly links: LinkDTO[] = [],
    ) {}

}