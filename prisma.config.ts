import { ConfigModule } from '@nestjs/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

await ConfigModule.forRoot({ expandVariables: true });

export default definePrismaConfig({
	orm: ormConfig({
		contract: './src/prisma/contract.prisma',
		db: {
			connection: process.env.POSTGRES_URI!,
		},
	}),
});
