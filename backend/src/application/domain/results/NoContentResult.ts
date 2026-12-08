import {AbstractResult} from "./AbstractResult.js";


export class NoContentResult extends AbstractResult {

    /**
     * Default constructor to instantiate an empty result with no content
     */



    public isEmpty() {
        return true;
    }

}
