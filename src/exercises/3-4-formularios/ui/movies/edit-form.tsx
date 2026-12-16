'use client';
import { type MovieFormErrors, MovieInputSchema } from '@/live-coding/3-4-formularios/model/definitions';
import { Button } from '@/ui/button';
import {
  BanknotesIcon,
  ClockIcon,
  FilmIcon,
  TagIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { updateMovie } from '../../lib/actions';
import type { Movie } from '@/live-coding/3-4-formularios/model/definitions';
import type { FormEvent } from 'react';
import { useState } from 'react';
import styles from '@/live-coding/3-4-formularios/ui/movies/create-form.module.css';

export default function EditMovieForm({ movie }: { movie: Movie }) {

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<MovieFormErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const movieData = {
      title: formData.get('title'),
      director: formData.get('director'),
      genre: formData.get('genre'),
      release_year: Number(formData.get('release_year')),
      rating: formData.get('rating'),
      duration_minutes: Number(formData.get('duration_minutes')),
      purchase_price: Math.round(Number(formData.get('purchase_price')) * 100),
      rental_price: Math.round(Number(formData.get('rental_price')) * 100),
      status: formData.get('status')  // Returns null when no option is selected
    };
    setFieldErrors({});
    setErrorMessage(null);

    const validationResult = MovieInputSchema.safeParse(movieData);

    if (!validationResult.success) {
      setFieldErrors(validationResult.error.flatten().fieldErrors);
      setErrorMessage('Please fix the field errors.');
      return;
    }

    // En caso de éxito, la acción invalida la ruta y redirige.
    // Solo retorna un resultado cuando hay errores.
    const actionResult = await updateMovie(movie.id, validationResult.data);

    setFieldErrors(actionResult.errors);
    setErrorMessage(actionResult.message);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <fieldset className={styles.container}>
        <div className={styles.field}>
          <label htmlFor="title" className={styles.label}>
            Title
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="title"
              name="title"
              defaultValue={movie.title}
              type="text"
              placeholder="Enter movie title"
              className={styles.input}
            />
            <FilmIcon className={styles.icon} />
          </div>
          <FieldErrors id="title-error" errors={fieldErrors.title} />
        </div>

        <div className={styles.field}>
          <label htmlFor="director" className={styles.label}>
            Director
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="director"
              name="director"
              defaultValue={movie.director}
              type="text"
              placeholder="Enter director"
              className={styles.input}
             
            />
            <UserIcon className={styles.icon} />
          </div>
          <FieldErrors id="director-error" errors={fieldErrors.director} />
        </div>

        <div className={styles.gridTwoColumns}>
          <div className={styles.field}>
            <label htmlFor="genre" className={styles.label}>
              Genre
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="genre"
                name="genre"
                defaultValue={movie.genre}
                type="text"
                placeholder="Drama, action, comedy..."
                className={styles.input}
              />
              <TagIcon className={styles.icon} />
            </div>
            <FieldErrors id="genre-error" errors={fieldErrors.genre} />
          </div>

          <div className={styles.field}>
            <label htmlFor="rating" className={styles.label}>
              Rating
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="rating"
                name="rating"
                defaultValue={movie.rating}
                type="text"
                placeholder="PG-13"
                className={styles.input}
               
              />
              <TagIcon className={styles.icon} />
            </div>
            <FieldErrors id="rating-error" errors={fieldErrors.rating} />
          </div>
        </div>

        <div className={styles.gridThreeColumns}>
          <div className={styles.field}>
            <label htmlFor="release-year" className={styles.label}>
              Release year
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="release-year"
                name="release_year"
                defaultValue={movie.release_year}
                type="number"
                placeholder="2024"
                className={styles.input}
              />
              <ClockIcon className={styles.icon} />
            </div>
            <FieldErrors id="release-year-error" errors={fieldErrors.release_year} />
          </div>

          <div className={styles.field}>
            <label htmlFor="duration-minutes" className={styles.label}>
              Duration
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="duration-minutes"
                name="duration_minutes"
                defaultValue={movie.duration_minutes}
                type="number"
                placeholder="120"
                className={styles.input}
              />
              <ClockIcon className={styles.icon} />
            </div>
            <FieldErrors id="duration-minutes-error" errors={fieldErrors.duration_minutes} />
          </div>

          <div className={styles.field}>
            <label htmlFor="purchase-price" className={styles.label}>
              Purchase price
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="purchase-price"
                name="purchase_price"
                defaultValue={movie.purchase_price / 100}
                type="number"
                step="0.01"
                placeholder="12.99"
                className={styles.input}
              />
              <BanknotesIcon className={styles.icon} />
            </div>
            <FieldErrors id="purchase-price-error" errors={fieldErrors.purchase_price} />
          </div>
        </div>

        <div className={styles.gridTwoColumns}>
          <div className={styles.field}>
            <label htmlFor="rental-price" className={styles.label}>
              Rental price
            </label>
            <div className={styles.inputWrapper}>
              <input
                id="rental-price"
                name="rental_price"
                defaultValue={movie.rental_price / 100}
                type="number"
                step="0.01"
                placeholder="4.99"
                className={styles.input}
              />
              <BanknotesIcon className={styles.icon} />
            </div>
            <FieldErrors id="rental-price-error" errors={fieldErrors.rental_price} />
          </div>

          <div className={styles.field}>
            <label htmlFor="status" className={styles.label}>
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={movie.status}
              className={styles.select}
            >
              <option value="" disabled>
                Select status
              </option>
              <option value="available">Available</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            <FieldErrors id="status-error" errors={fieldErrors.status} />
          </div>
        </div>

        {errorMessage ? (
          <p className={styles.error}>{errorMessage}</p>
        ) : null}
      </fieldset>
      <div className={styles.actions}>
        <Link href="/dashboard/movies" className={styles.cancelButton}>
          Cancel
        </Link>
        <Button type="submit">
          Update Movie
        </Button>
      </div>
    </form>
  );
}

function FieldErrors({ id, errors }: { id: string; errors?: string[] }) {
  return (
    <div id={id}>
      {errors?.map((error) => (
        <p className={styles.error} key={error}>
          {error}
        </p>
      ))}
    </div>
  );
}
