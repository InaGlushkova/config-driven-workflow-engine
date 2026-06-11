import type { ClientSummary } from "../types";

type ClientSelectorProps = {
  clients: ClientSummary[];
  selectedClientId: string;
  onSelectClient: (clientId: string) => void;
};

export function ClientSelector({
  clients,
  selectedClientId,
  onSelectClient,
}: ClientSelectorProps) {
  return (
    <section className="panel">
      <p className="eyebrow">Clients</p>

      <h2 className="heading-md mt-3">Workflow configuration</h2>

      <p className="muted-text mt-2">
        Choose a client and load its dynamic workflow.
      </p>

      <select
        className="input mt-5"
        value={selectedClientId}
        onChange={(event) => onSelectClient(event.target.value)}
      >
        <option value="">Select client</option>

        {clients.map((client) => (
          <option key={client.clientId} value={client.clientId}>
            {client.clientName}
          </option>
        ))}
      </select>

      {selectedClientId && (
        <p className="mt-4 text-sm font-bold text-indigo-600">
          Selected: {selectedClientId}
        </p>
      )}
    </section>
  );
}