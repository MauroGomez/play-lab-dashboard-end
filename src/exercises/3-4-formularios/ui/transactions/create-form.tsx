'use client';

import styles from '@/ui/transactions/create-form.module.css';
import { TransactionFormSchema, type TransactionFormErrors } from '../../model/definitions';
import type { UserField, MovieField } from '@/model/definitions';
import Link from 'next/link';
import {
  CheckIcon,
  ClockIcon,
  FilmIcon,
  ShoppingCartIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { Button } from '@/ui/button';
import { createTransaction } from '../../lib/actions';
import { useState, type FormEvent } from 'react';

export default function CreateTransactionForm({
  users,
  movies,
}: {
  users: UserField[];
  movies: MovieField[];
}) {
  const [fieldErrors, setFieldErrors] = useState<TransactionFormErrors>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const transactionData = {
      user_id: formData.get('user_id'),
      movie_id: formData.get('movie_id'),
      type: formData.get('type'),
      status: formData.get('status'),
    };
    setFieldErrors({});
    setErrorMessage(null);
    const validationResult = TransactionFormSchema.safeParse(transactionData);
    if (!validationResult.success) {
      setFieldErrors(validationResult.error.flatten().fieldErrors);
      setErrorMessage('Please fix the field errors.');
      return;
    }

    // Solo retorna errores; en éxito, la acción redirige.
    const actionResult = await createTransaction(validationResult.data);
    setFieldErrors(actionResult.errors);
    setErrorMessage(actionResult.message);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className={styles.container}>
        {/* User Name */}
        <div className={styles.field}>
          <label htmlFor="user" className={styles.label}>
            Choose user
          </label>
          <div className={styles.inputWrapper}>
            <select
              id="user"
              name="user_id"
              className={styles.select}
              defaultValue=""
            >
              <option value="" disabled>
                Select a user
              </option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
            <UserCircleIcon className={styles.icon} />
          </div>

          <div id="user-error">
            {fieldErrors.user_id &&
              fieldErrors.user_id.map((error: string) => (
                <p className={styles.error} key={error}>
                  {error}
                </p>
              ))}
          </div>
        </div>

        {/* Movie */}
        <div className={styles.field}>
          <label htmlFor="movie" className={styles.label}>
            Choose movie
          </label>
          <div className={styles.inputWrapper}>
            <select
              id="movie"
              name="movie_id"
              className={styles.select}
              defaultValue=""
            >
              <option value="" disabled>
                Select a movie
              </option>
              {movies.map((movie) => (
                <option key={movie.id} value={movie.id}>
                  {movie.title}
                </option>
              ))}
            </select>
            <FilmIcon className={styles.icon} />
          </div>

          <div id="movie-error">
            {fieldErrors.movie_id &&
              fieldErrors.movie_id.map((error: string) => (
                <p className={styles.error} key={error}>
                  {error}
                </p>
              ))}
          </div>
        </div>

        {/* Transaction Type */}
        <fieldset className={styles.field}>
          <legend className={styles.label}>
            Set the operation type
          </legend>
          <div className={styles.radioGroup}>
            <div className={styles.radioOptions}>
              <div className={styles.radioOption}>
                <input
                  id="rental"
                  name="type"
                  type="radio"
                  value="rental"
                  className={styles.radio}
                />
                <label
                  htmlFor="rental"
                  className={styles.neutralOptionLabel}
                >
                  Rental <ClockIcon className={styles.optionIcon} />
                </label>
              </div>
              <div className={styles.radioOption}>
                <input
                  id="purchase"
                  name="type"
                  type="radio"
                  value="purchase"
                  className={styles.radio}
                />
                <label
                  htmlFor="purchase"
                  className={styles.purchaseLabel}
                >
                  Purchase <ShoppingCartIcon className={styles.optionIcon} />
                </label>
              </div>
            </div>
          </div>
          <div id="type-error">
            {fieldErrors.type &&
              fieldErrors.type.map((error: string) => (
                <p className={styles.error} key={error}>
                  {error}
                </p>
              ))}
          </div>
        </fieldset>

        {/* Transaction Status */}
        <fieldset>
          <legend className={styles.label}>
            Set the transaction status
          </legend>
          <div className={styles.radioGroup}>
            <div className={styles.radioOptions}>
              <div className={styles.radioOption}>
                <input
                  id="pending"
                  name="status"
                  type="radio"
                  value="pending"
                  className={styles.pendingRadio}
                />
                <label
                  htmlFor="pending"
                  className={styles.neutralOptionLabel}
                >
                  Pending <ClockIcon className={styles.optionIcon} />
                </label>
              </div>
              <div className={styles.radioOption}>
                <input
                  id="paid"
                  name="status"
                  type="radio"
                  value="paid"
                  className={styles.radio}
                />
                <label
                  htmlFor="paid"
                  className={styles.paidLabel}
                >
                  Paid <CheckIcon className={styles.optionIcon} />
                </label>
              </div>
            </div>
          </div>
          <div id="status-error">
            {fieldErrors.status &&
              fieldErrors.status.map((error: string) => (
                <p className={styles.error} key={error}>
                  {error}
                </p>
              ))}
          </div>
        </fieldset>

        <div>
          {errorMessage ? (
            <p className={styles.error}>{errorMessage}</p>
          ) : null}
        </div>
      </div>
      <div className={styles.actions}>
        <Link
          href="/dashboard/transactions"
          className={styles.cancelButton}
        >
          Cancel
        </Link>
        <Button type="submit">Create Transaction</Button>
      </div>
    </form>
  );
}
