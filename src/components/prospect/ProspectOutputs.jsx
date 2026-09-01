/**
 * ProspectOutputs — the Outputs tab: the four things Parallax generates for a
 * prospect. The generation flows themselves land in build order steps 5–6; for
 * now each is listed with what it's for and a way in. Outputs are always the
 * rep's move to trigger — never generated automatically (CLAUDE.md).
 */
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const OUTPUTS = [
  {
    slug: 'brief',
    name: 'Prospect brief',
    description:
      "The core output — a scannable read on the prospect's world, in their language. Richer if you run Research (Context tab) first.",
  },
  {
    slug: 'talking-points',
    name: 'Demo talking points',
    description:
      'A demo guide organized around their pain points, with branches for likely objections.',
  },
  {
    slug: 'script',
    name: 'Demo script',
    description:
      'The spoken form of the demo — the actual words to say, built from your talking points.',
  },
  {
    slug: 'one-pager',
    name: 'Follow-up one-pager',
    description:
      "A shareable summary the internal champion can forward to stakeholders who weren't on the call.",
  },
  {
    slug: 'questions',
    name: 'Discovery questions',
    description:
      'Questions to ask next, drawn from the gaps in what you know — grouped by priority, with why each matters.',
  },
];

export default function ProspectOutputs({ prospectId }) {
  const navigate = useNavigate();

  return (
    <ul className="space-y-3">
      {OUTPUTS.map((output) => (
        <li
          key={output.slug}
          className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface-card p-5"
        >
          <div>
            <h3 className="font-body font-semibold text-text-primary">{output.name}</h3>
            <p className="mt-0.5 text-sm text-text-secondary">{output.description}</p>
          </div>
          <Button
            intent="secondary"
            onClick={() => navigate(`/prospect/${prospectId}/${output.slug}`)}
          >
            Open
          </Button>
        </li>
      ))}
    </ul>
  );
}
