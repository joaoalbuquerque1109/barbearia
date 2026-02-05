import { getPendingAppointments } from "@/lib/dashboard-data";

export default async function PendingAppointmentsPage() {
  const appointments = await getPendingAppointments();

  return (
    <section className="grid">
      <h1>Pedidos Pendentes</h1>
      {appointments.length === 0 ? (
        <p>Nenhum pedido pendente no momento.</p>
      ) : (
        appointments.map((appointment: any) => (
          <div className="card" key={appointment.id}>
            <strong>{appointment.service?.name ?? "Serviço"}</strong>
            <p>Cliente: {appointment.client?.email ?? "-"}</p>
            <p>Horário: {new Date(appointment.starts_at).toLocaleString("pt-BR")}</p>
          </div>
        ))
      )}
    </section>
  );
}
