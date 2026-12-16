import { createTransaction, getTransactions, RelatedResourceNotFound } from '@/exercises/3-2-api-endpoints/model/data';
import type { TransactionInput } from '@/exercises/3-2-api-endpoints/model/definitions';

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get('query') ?? '';
  try {
    return Response.json(await getTransactions(query));
  } catch (error) {
    return Response.json({ message: 'Failed to fetch transactions.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  // Asumimos el formato esperado; incorporaremos validación más adelante.
  let body: TransactionInput;
  try {
    body = await request.json();
  } catch (error) {
    return Response.json({ message: 'Invalid JSON body.' }, { status: 400 });
  }
  try {
    return Response.json(await createTransaction(body), { status: 201 });
  } catch (error) {
    if (error instanceof RelatedResourceNotFound) {
      return Response.json({ message: error.message }, { status: 404 });
    }
    return Response.json({ message: 'Failed to create transaction.' }, { status: 500 });
  }
}
