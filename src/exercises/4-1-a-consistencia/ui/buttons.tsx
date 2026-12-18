// Incorporar estos componentes al ui/buttons.tsx construido en el live-coding.
// Conservar CreateLink y SubmitButton.
import type { ComponentProps } from 'react';
import Link from 'next/link';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import styles from './buttons.module.css';

type EditLinkProps = ComponentProps<typeof Link>;
type DeleteButtonProps = ComponentProps<'button'>;

export function EditLink({ children = 'Edit', className, ...rest }: EditLinkProps) {
  return (
    <Link {...rest} className={clsx(styles.secondary, className)}>
      <PencilIcon className={styles.actionIcon} />
      {children}
    </Link>
  );
}

export function DeleteButton({ children = 'Delete', className, type = 'button', ...rest }: DeleteButtonProps) {
  return (
    <button {...rest} type={type} className={clsx(styles.secondary, className)}>
      <TrashIcon className={styles.actionIcon} />
      {children}
    </button>
  );
}
