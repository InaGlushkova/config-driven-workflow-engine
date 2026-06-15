import { useState } from "react";
import { generateWorkflowDecisionReport } from "../../api/assistantApi";
import { getErrorMessage } from "../../utils/errorUtils";
import { MetricCard } from "./MetricCard";
import { ReportSection } from "./ReportSection";
import { RiskBadge } from "./RiskBadge";
import type { WorkflowDecisionReport, WorkflowAssistantProps } from "../../types";


export function WorkflowAssistant({ clientId }: WorkflowAssistantProps) {
  const [report, setReport] = useState<WorkflowDecisionReport | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleGenerateReport() {
    try {
      setIsGenerating(true);
      setErrorMessage("");

      const generatedReport = await generateWorkflowDecisionReport(clientId);

      setReport(generatedReport);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <section className="panel">
      <div className="mb-5">
        <p className="eyebrow">Workflow Decision Assistant</p>

        <h2 className="heading-md mt-3">Operational intelligence</h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Generates a structured decision report from workflow configuration and
          persisted submissions.
        </p>
      </div>

      <button
        className="button-primary w-full"
        type="button"
        disabled={isGenerating}
        onClick={handleGenerateReport}
      >
        {isGenerating ? "Analyzing..." : "Generate decision report"}
      </button>

      {errorMessage && <div className="feedback mt-4">{errorMessage}</div>}

      {report && (
        <div className="mt-5 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-slate-950">
                  {report.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {report.summary}
                </p>
              </div>

              <RiskBadge riskLevel={report.riskLevel} />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <MetricCard label="Health" value={`${report.healthScore}/100`} />
              <MetricCard
                label="Submissions"
                value={String(report.metadata.totalSubmissions)}
              />
              <MetricCard
                label="Generated"
                value={new Date(report.metadata.generatedAt).toLocaleTimeString()}
              />
            </div>
          </section>

          <ReportSection title="Detected signals" items={report.detectedSignals} />

          <ReportSection
            title="Recommended actions"
            items={report.recommendedActions}
          />

          <ReportSection
            title="Automation opportunities"
            items={report.automationOpportunities}
          />
        </div>
      )}
    </section>
  );
}
