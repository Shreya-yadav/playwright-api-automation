import { APIBase } from './api-base';
import type { GetMethodOptions } from "../models/restapi-option";

export class GetUtils extends APIBase {
  constructor(context) {
    super(context);
  }

  async performGetOperation(options: GetMethodOptions) {
    const response = await this.requestContext.get(options.url, {
      headers: options.headers ?? {},
      params: options.params ?? {},
    });
    return response;
  }
}