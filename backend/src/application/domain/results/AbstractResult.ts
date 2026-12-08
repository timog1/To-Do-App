


export abstract class AbstractResult{
    hasError: boolean;
    errorCode: number;
    errorMessage: string;
    databaseExecutionTimeInMs: number;
    abstract isEmpty(): boolean;
    publicsetError(errorCode: number,errorMessage: string) {
    this.hasError = true;
    this.errorCode = errorCode;
    this.errorMessage = errorMessage;
}

}