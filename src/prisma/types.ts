import { Scalars, Shape } from '@prisma/orm-framework/components/runtime';

import { Models } from './contract.js';

export type User = Scalars<Models.public_User>;
export type UserWithAccounts = Shape<Models.public_User, { '+': 'accounts' }>;
export type UserAuthMethod = Models.public_User['authMethod'];
