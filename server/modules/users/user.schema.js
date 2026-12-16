import { object, z } from 'zod';

const userValidationSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z
    .string()
    .min(10)
    .max(25)
    .regex(/[0-9]/, 'Must contain a number')
    .regex(/[^A-Za-z0-9]/, 'Must contain a special character'),
});

export default userValidationSchema
