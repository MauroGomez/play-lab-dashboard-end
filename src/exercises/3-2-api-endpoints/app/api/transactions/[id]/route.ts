import { getTransaction, updateTransaction, deleteTransaction, RelatedResourceNotFound } from '@/exercises/3-2-api-endpoints/model/data';
import type { TransactionInput } from '@/exercises/3-2-api-endpoints/model/definitions';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  try {
    const transaction = await getTransaction(id);
    if (!transaction) return Response.json({ message: 'Transaction not found.' }, { status: 404 });
    return Response.json(transaction);
  } catch (error) {
    return Response.json({ message: 'Failed to fetch transaction.' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  // Asumimos el formato esperado; incorporaremos validación más adelante.
  let body: TransactionInput;
  try {
    body = await request.json();
  } catch (error) {
    return Response.json({ message: 'Invalid JSON body.' }, { status: 400 });
  }
  try {
    const transaction = await updateTransaction(id, body);
    if (!transaction) return Response.json({ message: 'Transaction not found.' }, { status: 404 });
    return Response.json(transaction);
  } catch (error) {
    if (error instanceof RelatedResourceNotFound) {
      return Response.json({ message: error.message }, { status: 404 });
    }
    return Response.json({ message: 'Failed to update transaction.' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  try {
    const deleted = await deleteTransaction(id);
    if (!deleted) return Response.json({ message: 'Transaction not found.' }, { status: 404 });
    return Response.json({ message: 'Deleted transaction.' });
  } catch (error) {
    return Response.json({ message: 'Failed to delete transaction.' }, { status: 500 });
  }
}
