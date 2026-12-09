import { getCardData } from '@/model/data';
import SummaryCard from '@/exercises/2-4-b-templating/ui/dashboard/summary-card';

export default async function CardWrapper() {
  const {
    numberOfRentals,
    numberOfSales,
    numberOfUsers,
    totalPaidTransactions,
  } = await getCardData();

  return (
    <>
      <SummaryCard title="Ingresos" value={totalPaidTransactions} icon="banknotes" />
      <SummaryCard title="Total alquileres" value={numberOfRentals} icon="clock" />
      <SummaryCard title="Total ventas" value={numberOfSales} icon="shoppingBag" />
      <SummaryCard
        title="Total usuarios"
        value={numberOfUsers}
        icon="users"
      />
    </>
  );
}
