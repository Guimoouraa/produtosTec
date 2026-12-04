export default function AdminPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-red-600">Área do Administrador</h1>
      <p className="mt-4 text-gray-600">Apenas usuários com nível ADMIN veem esta página.</p>
    </div>
  );
}