import type { UserPayload } from '../data/user-payload';

export function buildUserPayload(overrides: Partial<UserPayload> = {}): UserPayload {
  return {
    name: 'Name',
    role: 'Role',
    email: 'email@example.com',
    ...overrides  // allows overriding fields
  };
}