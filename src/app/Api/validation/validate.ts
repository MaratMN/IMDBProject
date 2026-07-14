import { z } from 'zod';

export const validateData = <T>(schema: z.ZodType<T>, data: unknown): T => {


    try {
        return schema.parse(data);
    } catch (error) {
        if (error instanceof z.ZodError) {
            const messages = error.issues.map((issue) => issue.message).join(', ');
            console.error('Validation error:', messages);
            console.error('Full error:', error.issues);
            throw new Error(`Validation failed: ${messages}`);
        }
        throw error;
    }
};