import { getBarbers } from "@/lib/dashboard-data";

export default async function BarbeirosPage() {
  const barbers = await getBarbers();

  return (
    <section className="grid">
      <h1>Barbeiros</h1>
      {barbers.length === 0 ? (
        <p>Nenhum barbeiro cadastrado.</p>
      ) : (
        <ul>
          {barbers.map((barber: any) => (
            <li key={barber.id}>{barber.email} ({barber.role})</li>
          ))}
        </ul>
      )}
    </section>
  );
}
