'use client';

import { TrashIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ConfirmationModal } from '@/live-coding/3-3-cliente-servidor/ui/confirmation-modal';
import styles from './delete-button.module.css';

export default function DeleteTransactionButton({ id }: { id: string }) {
  const router = useRouter();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  function handleDeleteClick() {
    setIsConfirmOpen(true);
  }

  function handleCancel() {
    setIsConfirmOpen(false);
  }

  async function handleConfirm() {
    setIsConfirmOpen(false);

    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete transaction.');
      }
      router.refresh();
    } catch (error) {
      console.error('Error deleting transaction:', error);
    }
  }

  return (
    <>
      <button type="button" className={styles.button} onClick={handleDeleteClick}>
        <TrashIcon className={styles.icon} /> Delete
      </button>
      {isConfirmOpen && (
        <ConfirmationModal
          title="Delete transaction"
          message="Are you sure you want to delete this transaction?"
          confirmLabel="Delete"
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </>
  );
}
