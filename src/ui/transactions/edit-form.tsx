'use client';

import styles from './edit-form.module.css';
import { UserField, Transaction, MovieField } from '@/model/definitions';
import {
  CheckIcon,
  ClockIcon,
  FilmIcon,
  ShoppingCartIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { SubmitButton } from '@/ui/buttons';
import { updateTransaction, State } from '@/lib/actions';
import { useActionState } from 'react';

export default function EditTransactionForm({
  transaction,
  users,
  movies,
}: {
  transaction: Transaction;
  users: UserField[];
  movies: MovieField[];
}) {
  const initialState: State = { message: null, errors: {} };
  const updateTransactionWithId = updateTransaction.bind(null, transaction.id);
  const [state, formAction] = useActionState(updateTransactionWithId, initialState);

  return (
    <form action={formAction}>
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
              defaultValue={transaction.user_id}
              aria-describedby="user-error"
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

          <div id="user-error" aria-live="polite" aria-atomic="true">
            {state.errors?.user_id &&
              state.errors.user_id.map((error: string) => (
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
              defaultValue={transaction.movie_id}
              aria-describedby="movie-error"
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

          <div id="movie-error" aria-live="polite" aria-atomic="true">
            {state.errors?.movie_id &&
              state.errors.movie_id.map((error: string) => (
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
                  defaultChecked={transaction.type === 'rental'}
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
                  defaultChecked={transaction.type === 'purchase'}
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
          <div id="type-error" aria-live="polite" aria-atomic="true">
            {state.errors?.type &&
              state.errors.type.map((error: string) => (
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
                  defaultChecked={transaction.status === 'pending'}
                  className={styles.radio}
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
                  defaultChecked={transaction.status === 'paid'}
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
          <div id="status-error" aria-live="polite" aria-atomic="true">
            {state.errors?.status &&
              state.errors.status.map((error: string) => (
                <p className={styles.error} key={error}>
                  {error}
                </p>
              ))}
          </div>
        </fieldset>

        <div aria-live="polite" aria-atomic="true">
          {state.message ? (
            <p className={styles.formError}>{state.message}</p>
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
        <SubmitButton>Edit Transaction</SubmitButton>
      </div>
    </form>
  );
}
