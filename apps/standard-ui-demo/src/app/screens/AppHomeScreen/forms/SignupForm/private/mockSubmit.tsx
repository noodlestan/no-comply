import type { SignupData } from '../types';

export const mockSubmit = async (data: SignupData): Promise<void> => {
	console.info('submitted', data);
};
