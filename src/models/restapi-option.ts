import type { ReadStream } from "fs";

export interface GetMethodOptions {
    url: string;
    headers?: Record<string,string>;
    params?: Record<string,string | number | boolean>;
}


export interface PostMethodOptions {
    url: string;
    headers?: Record<string,string>;
    params?: Record<string,string | number | boolean>;
    data?: any;
    form?: Record<string, string | number | boolean>;
    multipart?: {
        [key: string]:
        | string
        | number 
        | boolean
        | ReadStream
        | {
            name: string;
            mimeType: string;
            buffer: Buffer;
        };
    };
}

export interface PutMethodOptions extends PostMethodOptions {}
export interface DeleteMethodOptions extends GetMethodOptions {}