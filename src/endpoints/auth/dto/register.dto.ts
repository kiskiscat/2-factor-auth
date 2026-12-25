import { z } from 'zod';

export const registerSchema = z.strictObject({
	email: z.email({ error: 'Введите корректный email' }).max(256),
	password: z
		.string()
		.min(6, 'Пароль должен содержать минимум 6 символов')
		.max(120, 'Пароль не должен превышать 120 символов'),
	displayName: z.string().trim().min(1, 'Введите имя').max(100),
});

export type RegisterDto = z.infer<typeof registerSchema>;
