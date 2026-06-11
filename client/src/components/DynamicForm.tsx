import { useState, useEffect } from "react";
import type { SyntheticEvent } from "react";
import type { ClientWorkflowConfig, SubmissionPayload } from "../types";

type DynamicFormProps = {
  config: ClientWorkflowConfig;
  onSubmit: (data: SubmissionPayload) => Promise<void>;
};

export function DynamicForm({ config, onSubmit }: DynamicFormProps) {
  const [formData, setFormData] = useState<SubmissionPayload>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormData({});
  }, [config.clientId]);

  function updateField(name: string, value: string) {
    const field = config.fields.find((item) => item.name === name);

    const parsedValue =
      field?.type === "number" && value !== "" ? Number(value) : value;

    setFormData((currentData) => ({
      ...currentData,
      [name]: parsedValue,
    }));
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmitting(true);

    try {
      await onSubmit(formData);
      setFormData({});
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="panel">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Generated workflow</p>
          <h2 className="heading-md mt-3">{config.workflowName}</h2>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {config.enabledModules.map((module) => (
          <span key={module} className="badge-indigo">
            {module}
          </span>
        ))}
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {config.fields.map((field) => (
          <div className="space-y-2" key={field.name}>
            <label
              className="block text-sm font-black text-slate-700"
              htmlFor={field.name}
            >
              {field.label}
              {field.required && <span className="ml-1 text-red-500">*</span>}
            </label>

            {field.type === "select" ? (
              <select
                id={field.name}
                className="input"
                required={field.required}
                value={String(formData[field.name] ?? "")}
                onChange={(event) => updateField(field.name, event.target.value)}
              >
                <option value="">Select option</option>

                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={field.name}
                className="textarea"
                required={field.required}
                value={String(formData[field.name] ?? "")}
                onChange={(event) => updateField(field.name, event.target.value)}
              />
            ) : (
              <input
                id={field.name}
                className="input"
                type={field.type}
                required={field.required}
                value={String(formData[field.name] ?? "")}
                onChange={(event) => updateField(field.name, event.target.value)}
              />
            )}
          </div>
        ))}

        <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit workflow"}
        </button>
      </form>
    </section>
  );
}