'use client';

import { DeleteButton } from '@/ui/buttons';
import { useState } from 'react';
import { ConfirmationModal } from '@/ui/confirmation-modal';
import { deleteTransaction } from '@/lib/actions';

export default function DeleteTransactionButton({ id, title }: { id: string; title: string }) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    function handleDeleteClick() {
        setIsConfirmOpen(true);
    }

    async function handleConfirm() {
        setIsConfirmOpen(false);
        setIsDeleting(true);
        try {
            await deleteTransaction(id);
        } catch (error) {
            setIsDeleting(false);
            console.error('Error deleting transaction:', error);
        }
    }

    function handleCancel() {
        setIsConfirmOpen(false);
    }

    return (
        <>
            <DeleteButton
                onClick={handleDeleteClick}
                inProgress={isDeleting}
                disabled={isDeleting}
                aria-label={isDeleting ? `Deleting transaction for ${title}` : `Delete transaction for ${title}`}
            />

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
