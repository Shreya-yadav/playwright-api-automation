import { expect } from '@playwright/test';
import { test } from '../../utils/auth-fixture';
import { PostUtils } from '../../utils/post-utils';
import type { PostMethodOptions } from '../../model/restapi-options';
import type { GetMethodOptions } from '../../model/restapi-options';
import { buildUserPayload } from '../../utils/user-payload-builder';
import { GetUtils } from '../../utils/get-utils';

test('Get Call reused context', async ({ authRequest }) => {
  const getUtils = new GetUtils(authRequest); 
  const options: GetMethodOptions = {
    url: '/get?foo=bar',
    headers: {
      'Authorization': 'Bearer token'
    }
  };
  const response = await getUtils.performGetOperation(options);
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Response:', body);
});

// raw text payload example
// using injected API context
test('POST raw JSON body', async ({ authRequest }) => {
  const postUtils = new PostUtils(authRequest);  // inject context

  const options: PostMethodOptions = {
    url: '/post', 
    headers: {
      'Content-Type': 'application/json'
    },  
    data: {
      test: 'value'
    }
  };

  const response = await postUtils.performPostOperation(options);
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Response:', body);
  expect(body.data).toEqual({ test: 'value' }); 

});

// form data example
test('POST form data', async ({ authRequest }) => {
  const postUtils = new PostUtils(authRequest);

  const options: PostMethodOptions = {
    url: '/post',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    form: {
      foo1: 'bar1',
      foo2: 'bar2'
    }
  };

  const response = await postUtils.performPostOperation(options);
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Response:', body);

  expect(body.form).toEqual({
    foo1: 'bar1',
    foo2: 'bar2'
  });
});


test('POST using reusable payload builder', async ({ authRequest }) => {
  const postUtils = new PostUtils(authRequest);

  const payload = buildUserPayload({
    name: 'Shreya',
    role: 'UE',
    email: 'shreya@ukg.com'
  });

  const options: PostMethodOptions = {
    url: '/post',
    headers: {
      'Content-Type': 'application/json'
    },
    data: payload
  };

  const response = await postUtils.performPostOperation(options);
  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log('Response:', body);

  expect(body.json).toEqual(payload); 
});