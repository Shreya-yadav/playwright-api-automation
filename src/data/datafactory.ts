import {faker} from '@faker-js/faker';
    export function generateUserPayload () {
    return {
    name: faker.person.fullName(), email: faker.internet.email(),
    password: faker.internet.password({ length: 8}),
    };
}    