import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';

import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

const contract = contractFromJson<Contract>(contractJson);

export const createDb = (url: string) => postgres({ contract, url });

export type Database = ReturnType<typeof createDb>;
