import type {APIRequestContext} from '@playwright/test';

export class APIBase {
    protected requestContext: APIRequestContext;

    constructor(context: APIRequestContext, base_url?: string){
        this.requestContext = context;
    }
}