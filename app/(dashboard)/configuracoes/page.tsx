import { getServices } from "@/lib/dashboard-data";

export default async function ConfiguracoesPage() {
  const services = await getServices();

  return (
    <section className="grid">
      <h1>Configurações de Serviços</h1>
      {services.length === 0 ? (
        <p>Nenhum serviço cadastrado.</p>
      ) : (
        services.map((service: any) => (
          <div className="card" key={service.id}>
            <strong>{service.name}</strong>
            <p>Preço: R$ {Number(service.price).toFixed(2)}</p>
            <p>Duração: {service.duration_minutes} min</p>
          </div>
        ))
      )}
    </section>
  );
}
