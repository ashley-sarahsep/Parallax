/**
 * LearningStyle — "How you learn," the seller-as-learner profile.
 *
 * Parallax models two audiences: the prospect (whose world the outputs
 * describe) and the rep (who actually has to absorb them). Tone is the rep's
 * voice; this is how the rep best *takes in* information — the shape it should
 * take so it lands the way their brain works. Reading is only one way people
 * learn, so this is framed around digesting, not reading. It folds into the
 * system prompt (see prompts/context.js learningStyleBlock) as a format layer
 * that never overrides substance or honesty.
 *
 * Everything here is opt-in. Left untouched, nothing is sent and every output
 * keeps its default layout — same convention as tone and frameworks.
 */

const STRUCTURE = [
  ['bullets', 'Bullet points & lists', 'Scannable fragments over running paragraphs'],
  ['paragraphs', 'Short, broken-up paragraphs', 'A few sentences at a time, with breathing room'],
  ['tables', 'Tables & comparison grids', 'Parallel parts laid side by side'],
  ['prose', 'Narrative prose', 'Connected writing that flows as one piece'],
  ['mixed', 'Mix it up', 'Whatever fits each piece best'],
];

const DENSITY = [
  ['concise', 'Just the essentials', 'Tight and glanceable'],
  ['balanced', 'Balanced', 'Useful depth, no padding'],
  ['thorough', 'Full depth', "Don't cut nuance to save space"],
];

function CardGroup({ legend, options, value, onSelect }) {
  return (
    <fieldset>
      <legend className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text-muted">
        {legend}
      </legend>
      <div className="space-y-1.5">
        {options.map(([val, label, hint]) => {
          const selected = value === val;
          return (
            <button
              key={val}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(selected ? '' : val)}
              className={`block w-full rounded-md border px-3 py-2 text-left transition-colors ${
                selected
                  ? 'border-[1.5px] border-accent bg-accent-soft'
                  : 'border-border hover:border-border-strong'
              }`}
            >
              <span
                className={`block text-sm ${
                  selected ? 'font-semibold text-text-primary' : 'text-text-secondary'
                }`}
              >
                {label}
              </span>
              <span className="mt-0.5 block text-xs text-text-muted">{hint}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Toggle({ checked, onChange, title, hint }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-start justify-between gap-4 rounded-md border px-3 py-2.5 text-left transition-colors ${
        checked ? 'border-[1.5px] border-accent bg-accent-soft' : 'border-border hover:border-border-strong'
      }`}
    >
      <span>
        <span
          className={`block text-sm ${
            checked ? 'font-semibold text-text-primary' : 'text-text-secondary'
          }`}
        >
          {title}
        </span>
        <span className="mt-0.5 block text-xs text-text-muted">{hint}</span>
      </span>
      <span
        aria-hidden
        className={`mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
          checked ? 'bg-accent' : 'bg-border-strong'
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-surface-card transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </span>
    </button>
  );
}

export default function LearningStyle({ value, onChange }) {
  const rs = value || {
    structure: '',
    density: '',
    summaryFirst: false,
    useTables: false,
    notes: '',
  };

  function set(patch) {
    onChange({ ...rs, ...patch });
  }

  return (
    <section className="border-t border-border py-6">
      <div className="mb-4">
        <h2 className="font-body text-base font-semibold text-text-primary">
          How you learn
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
          You're the other audience. These outputs describe the prospect's world
          — but <em>you're</em> the one who has to absorb them, fast, before a
          call. Everyone takes in information differently. Tell Parallax how you
          learn best and it shapes the layout to match. This only changes how
          outputs are <em>laid out</em>, never what they say. All optional.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <CardGroup
          legend="Preferred structure"
          options={STRUCTURE}
          value={rs.structure}
          onSelect={(structure) => set({ structure })}
        />
        <div className="space-y-5">
          <CardGroup
            legend="How much detail"
            options={DENSITY}
            value={rs.density}
            onSelect={(density) => set({ density })}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Toggle
          checked={rs.summaryFirst}
          onChange={(summaryFirst) => set({ summaryFirst })}
          title="Lead with the bottom line"
          hint="A 1–2 line TL;DR at the top of every output"
        />
        <Toggle
          checked={rs.useTables}
          onChange={(useTables) => set({ useTables })}
          title="Use tables & callouts"
          hint="Structured layout where it beats prose"
        />
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-text-muted">
          In your own words
        </label>
        <textarea
          rows={2}
          className="w-full rounded-md border border-border bg-surface-card px-3 py-2 text-sm leading-relaxed text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
          placeholder="e.g. I skim headers first, then dig in — put the one thing I can't miss up top. I hate long intros."
          value={rs.notes}
          onChange={(e) => set({ notes: e.target.value })}
        />
      </div>
    </section>
  );
}
