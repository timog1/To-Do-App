


export class link{

    toString(): string{
        return this.href + this.rel + this.type;
    }
    constructor( private href: string,
    private rel: string,
    private type: string){


    }

}