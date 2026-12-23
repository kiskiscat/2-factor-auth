import { db } from './db.js';

export async function getAllUsers() {
	return db.orm.public.User.all();
}
