/**
 * RepeatableSection — one collapsible-feeling block of the product form for a
 * list of structured entries (value props, features, differentiators, …).
 *
 * The guidance text does the work a rigid label can't: it nudges the rep toward
 * specificity ("Not the tagline — the real, concrete things"), which is what
 * makes every downstream output specific rather than generic (spec §4.1). Each
 * entry is a small card the rep can add to or remove from; empty is a calm,
 * inviting state, not an error.
 */
import Button from '../common/Button';
import { TextInput, TextArea, Select } from '../common/inputs';

export default function RepeatableSection({
  title,
  guidance,
  entries,
  fields,
  onChange,
  newEntry,
  addLabel = 'Add another',
}) {
  function updateEntry(index, key, value) {
    const next = entries.map((entry, i) =>
      i === index ? { ...entry, [key]: value } : entry,
    );
    onChange(next);
  }

  function removeEntry(index) {
    onChange(entries.filter((_, i) => i !== index));
  }

  function addEntry() {
    onChange([...entries, newEntry()]);
  }

  return (
    <section className="border-t border-border py-6">
      <div className="mb-4">
        <h2 className="font-body text-base font-semibold text-text-primary">{title}</h2>
        {guidance && (
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">{guidance}</p>
        )}
      </div>

      <div className="space-y-3">
        {entries.map((entry, index) => (
          <div
            key={index}
            className="group relative rounded-lg border border-border bg-surface-bg/50 p-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {fields.map((field) => {
                const spanFull =
                  field.type === 'textarea' || field.width === 'full';
                const shared = {
                  label: field.label,
                  value: entry[field.key] || '',
                  onChange: (e) => updateEntry(index, field.key, e.target.value),
                };
                let control;
                if (field.type === 'textarea') {
                  control = <TextArea placeholder={field.placeholder} {...shared} />;
                } else if (field.type === 'select') {
                  control = <Select options={field.options} {...shared} />;
                } else {
                  control = <TextInput placeholder={field.placeholder} {...shared} />;
                }
                return (
                  <div key={field.key} className={spanFull ? 'sm:col-span-2' : ''}>
                    {control}
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => removeEntry(index)}
              className="absolute right-3 top-3 text-xs text-text-muted opacity-0 transition-opacity hover:text-text-primary group-hover:opacity-100"
              aria-label="Remove this entry"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <Button intent="ghost" size="sm" onClick={addEntry}>
          + {addLabel}
        </Button>
      </div>
    </section>
  );
}
