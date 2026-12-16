import { z } from 'zod';

export const TransactionSchema = z.object({
  id: z.string(),
  user_id: z.string().min(1, { message: 'Please select a user.' }),
  movie_id: z.string().min(1, { message: 'Please select a movie.' }),
  type: z.enum(['rental', 'purchase'], {
    invalid_type_error: 'Please select a transaction type.',
  }),
  status: z.enum(['pending', 'paid'], {
    invalid_type_error: 'Please select a transaction status.',
  }),
  amount: z.number().int().gt(0),
  date: z.string(),
});

export const TransactionFormSchema = TransactionSchema.omit({
  id: true,
  date: true,
  amount: true,
});

export type TransactionFormErrors =
  z.inferFlattenedErrors<typeof TransactionFormSchema>['fieldErrors'];

export type Transaction = z.infer<typeof TransactionSchema>;

export type TransactionInput = Omit<Transaction, 'id'>;
