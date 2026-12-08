import {AbstractResult} from "./AbstractResult.js";

export class CollectionModelResult<T> extends AbstractResult{
    amountOfResults: number;
    result: T[];
    isEmpty(): boolean {
        return false;
    }

    constructor(result: T[]) {
        super();
       this.result = result
        this.amountOfResults = result.length;
    }


}