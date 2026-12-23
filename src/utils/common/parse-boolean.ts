export const parseBoolean = (value: unknown): boolean => {
	if (typeof value === 'boolean') {
		return value;
	}

	const normalizedValue = String(value).trim().toLowerCase();

	if (normalizedValue === 'true') {
		return true;
	}

	if (normalizedValue === 'false') {
		return false;
	}

	throw new Error(`Cannot transform ${value} into logical type`);
};
