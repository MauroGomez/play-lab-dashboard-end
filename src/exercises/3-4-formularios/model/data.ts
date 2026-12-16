import { sql } from '@/lib/db';
import type { UserField } from '@/model/definitions';
import type { Transaction, TransactionInput } from './definitions';

export async function createTransaction(transaction: TransactionInput) {
  const transactions = await sql<Transaction[]>`
    INSERT INTO transactions (user_id, movie_id, type, amount, status, date)
    VALUES (
      ${transaction.user_id},
      ${transaction.movie_id},
      ${transaction.type},
      ${transaction.amount},
      ${transaction.status},
      ${transaction.date}
    )
    RETURNING *
  `;

  return transactions[0];
}

export async function getUser(id: string) {
  const users = await sql<UserField[]>`SELECT id, name FROM users WHERE id = ${id}`;
  return users[0];
}

