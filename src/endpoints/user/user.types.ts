import { UserAuthMethod } from '../../prisma/types.js';

export type Create = {
	email: string;
	rawPassword: string;
	displayName: string;
	picture: string;
	isVerified: boolean;
	authMethod: UserAuthMethod;
};
