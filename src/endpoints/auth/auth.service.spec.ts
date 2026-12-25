import { InternalServerErrorException } from '@nestjs/common';
import type { Request } from 'express';
import { describe, expect, it, vi } from 'vitest';

import type { User } from '../../prisma/types.js';
import type { PrismaService } from '../prisma/prisma.service.js';
import type { UsersService } from '../user/user.service.js';

import { AuthService } from './auth.service.js';

describe('registration session persistence', () => {
	function setup() {
		const user = { id: 'test-user' } as User;
		const users = {
			finByEmail: vi.fn().mockResolvedValue(null),
			create: vi.fn().mockResolvedValue(user),
		};
		const prisma = {
			enums: {
				public: {
					UserAuthMethod: { members: { CREDENTIALS: 'CREDENTIALS' } },
				},
			},
		};
		let completeSave!: (error?: Error) => void;
		const session = {
			userId: undefined as string | undefined,
			save: vi.fn((callback: (error?: Error) => void) => {
				completeSave = callback;
			}),
		};
		const service = new AuthService(
			prisma as unknown as PrismaService,
			users as unknown as UsersService,
		);
		const result = service.register({ session } as unknown as Request, {
			email: 'test@example.com',
			password: 'password123',
			displayName: 'Test',
		});
		return {
			user,
			session,
			result,
			complete: (error?: Error) => completeSave(error),
		};
	}

	it('waits for the session store before reporting success', async () => {
		const { user, session, result, complete } = setup();
		let settled = false;
		void result.then(() => {
			settled = true;
		});
		await vi.waitFor(() => expect(session.save).toHaveBeenCalledOnce());
		expect(session.userId).toBe(user.id);
		expect(settled).toBe(false);
		complete();
		await expect(result).resolves.toBe(user);
	});

	it('reports session store failures instead of returning success', async () => {
		const { session, result, complete } = setup();
		const assertion = expect(result).rejects.toBeInstanceOf(
			InternalServerErrorException,
		);
		await vi.waitFor(() => expect(session.save).toHaveBeenCalledOnce());
		complete(new Error('Redis unavailable'));
		await assertion;
	});
});
