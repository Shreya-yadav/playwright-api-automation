import { APIBase } from './api-base';
import type { PutMethodOptions } from "../models/restapi-option";

export class PutUtils extends APIBase {
  constructor(context) {
    super(context);
  }

  async performPutOperation(options: PutMethodOptions) {
    const response = await this.requestContext.put(options.url, {
      headers: options.headers ?? {},
      params: options.params ?? {},
      data: options.data,
      form: options.form,
      multipart: options.multipart,
    });
    return response;
  }
}