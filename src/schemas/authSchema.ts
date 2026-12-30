import z from 'zod'

export const signUpSchema = z
  .object({
    name: z.string().min(3, 'Full Name must be at least 3 characters.'),
    email: z.email({ message: 'Invalid Email address' }),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .max(12, 'password must be at most 12 characters.'),
    confirmPassword: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .max(12, 'password must be at most 12 characters.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match!',
    path: ['confirmPassword'],
  })

export const loginSchema = z.object({
  email: z.email({ message: 'Invalid Email address' }),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(12, 'password must be at most 12 characters.'),
})
