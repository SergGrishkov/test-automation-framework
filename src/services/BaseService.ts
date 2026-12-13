export abstract class BaseService<T> {
    protected readonly client: T;

    constructor(client: T) {
        this.client = client;
    }
}
