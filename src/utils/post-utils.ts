import { APIBase } from './api-base';
import type { PostMethodOptions } from "../models/restapi-option";

export class PostUtils extends APIBase {
  constructor(context) {
    super(context);
  }

  async performPostOperation(options: PostMethodOptions) {
    const response = await this.requestContext.post(options.url, {
      headers: options.headers ?? {},
      params: options.params ?? {},
      data: options.data,
      form: options.form,
      multipart: options.multipart,
    });
    return response;
  }
}