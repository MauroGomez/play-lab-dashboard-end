import Header from '@/ui/header';
 
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <Header title={`Editar película ${id}`} />
    </div>
  );
};
