import { APIBase } from './api-base';
import type { DeleteMethodOptions } from "../models/restapi-option";

export class DeleteUtils extends APIBase {
  constructor(context) {
    super(context);
  }

  async performDeleteOperation(options: DeleteMethodOptions) {
    const response = await this.requestContext.delete(options.url, {
      headers: options.headers ?? {},
      params: options.params ?? {},
    });
    return response;
  }
}