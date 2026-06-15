import { ClientSelector } from "./components/ClientSelector";
import { DynamicForm } from "./components/DynamicForm";
import { SubmissionsList } from "./components/SubmissionsList";
import { useWorkflowDashboard } from "./hooks/useWorkflowDashboard";
import { WorkflowAssistant } from "./components/workflow-assistant/WorkflowAssistant";

function App() {
  const {
    clients,
    selectedClientId,
    selectedConfig,
    submissions,
    isLoading,
    feedback,
    setSelectedClientId,
    submitWorkflow,
  } = useWorkflowDashboard();

  return (
    <main className="app-shell">
      <div className="page-container">
        <header className="mb-8 flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow mb-3">Configurable business software</p>

            <h1 className="heading-xl">Workflow Engine</h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              A reusable platform for client-specific workflows, dynamic forms,
              server-side validation, and persisted submissions.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-right">
            <div>
              <p className="text-xs text-slate-500">Frontend</p>
              <p className="text-sm font-semibold text-slate-950">React TS</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Backend</p>
              <p className="text-sm font-semibold text-slate-950">Node.js</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Database</p>
              <p className="text-sm font-semibold text-slate-950">PostgreSQL</p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
            <section className="sidebar-panel">
              <p className="eyebrow-light">Platform</p>

              <h2 className="mt-3 text-xl font-semibold">
                Client configuration
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Select a client to load its workflow schema, enabled modules,
                and validation rules.
              </p>
            </section>

            <ClientSelector
              clients={clients}
              selectedClientId={selectedClientId}
              onSelectClient={setSelectedClientId}
            />

            {selectedConfig && (
              <section className="panel">
                <p className="eyebrow">Active workflow</p>

                <h3 className="heading-md mt-3">{selectedConfig.clientName}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {selectedConfig.workflowName}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedConfig.enabledModules.map((module) => (
                    <span key={module} className="badge-neutral">
                      {module}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </aside>

          <section className="space-y-5">
            {isLoading && <div className="info">Loading workflow data...</div>}

            {feedback && (
              <div className={feedback.type === "error" ? "feedback" : "success"}>
                {feedback.message}
              </div>
            )}

            {!selectedConfig && !isLoading && (
              <section className="panel-muted grid min-h-[420px] place-items-center text-center">
                <div>
                  <p className="eyebrow mb-3">No workflow selected</p>

                  <h2 className="heading-lg">Choose a client to start</h2>

                  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
                    The interface is generated from configuration. Changing the
                    selected client changes the form fields, modules, and saved
                    submissions.
                  </p>
                </div>
              </section>
            )}

            {selectedConfig && (
              <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
                <div className="space-y-5">
                  <DynamicForm config={selectedConfig} onSubmit={submitWorkflow} />

                  <WorkflowAssistant clientId={selectedConfig.clientId} />
                </div>

                <SubmissionsList submissions={submissions} />
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}

export default App;