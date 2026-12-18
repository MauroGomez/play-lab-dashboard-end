'use client';

import { DeleteButton } from '@/ui/buttons';
import { useState } from 'react';
import { ConfirmationModal } from '@/ui/confirmation-modal';
import { deleteMovie } from '@/lib/actions';

export default function DeleteMovieButton({ id, title }: { id: string; title: string }) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    function handleDeleteClick() {
        setIsConfirmOpen(true);
    }

    async function handleConfirm() {
        setIsConfirmOpen(false);
        setIsDeleting(true);
        try {
            await deleteMovie(id);
        } catch (error) {
            setIsDeleting(false);
            console.error('Error deleting movie:', error);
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
                aria-label={isDeleting ? `Deleting ${title}` : `Delete ${title}`}
            />

            {isConfirmOpen && (
                <ConfirmationModal
                    title="Delete movie"
                    message="Are you sure you want to delete this movie?"
                    confirmLabel="Delete"
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />
            )}
        </>
    );
}
