import {AbstractResult} from "./AbstractResult.js";

export class SingleModelResult<T> extends AbstractResult{
    amountOfResults: number;
    result: T;
    isEmpty(): boolean {
        return false;
    }

    constructor(result: T) {
        super();
        this.result = result

    }


}