import { ClientCard } from "@/components/client-card";
import { SectionShell } from "@/components/section-shell";
import { clients } from "@/lib/clients";

export function LiveClients() {
  return (
    <SectionShell
      id="clients"
      eyebrow="Client Feedback"
      title="What My Clients Say"
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client, index) => (
          <ClientCard
            key={`${client.name}-${client.projectTitle}`}
            {...client}
            index={index}
          />
        ))}
      </div>
    </SectionShell>
  );
}
