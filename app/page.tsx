'use client';

import { ChangeEvent, useMemo, useState } from 'react';

type FormState = {
  applicantName: string;
  streetAddress: string;
  cityStateZip: string;
  email: string;
  phone: string;
  grantOrganization: string;
  grantFocus: string;
  introduction: string;
  initiativeSummary: string;
  impactStatement: string;
  budgetSnapshot: string;
  accountabilityPlan: string;
  closingRemark: string;
};

const defaultState: FormState = {
  applicantName: 'Jordan Williams',
  streetAddress: '123 Peachtree Street NE',
  cityStateZip: 'Atlanta, GA 30303',
  email: 'jordan.williams@email.com',
  phone: '(404) 555-0199',
  grantOrganization: 'Georgia Department of Economic Development Grants Committee',
  grantFocus: 'entrepreneurial growth and workforce development',
  introduction:
    'As a lifelong Georgia resident committed to fostering equitable economic mobility, I am eager to present this grant proposal for your consideration.',
  initiativeSummary:
    'I am launching the Peach State Innovation Lab, a hybrid learning and incubation hub that equips underrepresented founders with business fundamentals, mentorship, and access to capital-ready resources. The program blends in-person workshops across Fulton, DeKalb, and Clayton counties with a statewide virtual classroom to ensure statewide inclusion.',
  impactStatement:
    'Over the next 12 months the lab will serve 120 aspiring entrepreneurs, creating an estimated 75 new jobs and retaining an additional 50 roles in historically overlooked communities. Our curriculum was co-designed with local chambers of commerce and HBCU partners to align with Georgia’s strategic economic development pillars.',
  budgetSnapshot:
    'The requested $85,000 will underwrite curriculum development, expert facilitators, digital infrastructure, and seed micro-grants that unlock private co-investment. Matching commitments totaling $42,500 have already been secured from regional sponsors and alumni contributions.',
  accountabilityPlan:
    'Program milestones, participant outcomes, and budget performance will be tracked through a transparent dashboard shared with the granting agency each month. Quarterly listening sessions with community stakeholders will ensure we adapt swiftly to measurable needs while maintaining full regulatory compliance.',
  closingRemark:
    'Thank you for championing initiatives that keep Georgia at the forefront of inclusive prosperity. I welcome the opportunity to provide any supplementary documentation and to meet with your team at your convenience.'
};

const labeledFields: Array<{
  key: keyof FormState;
  label: string;
  placeholder?: string;
  multiline?: boolean;
}> = [
  { key: 'applicantName', label: 'Applicant Name' },
  { key: 'streetAddress', label: 'Street Address' },
  { key: 'cityStateZip', label: 'City, State ZIP' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'grantOrganization', label: 'Grant Organization' },
  {
    key: 'grantFocus',
    label: 'Grant Focus Area',
    placeholder: 'e.g. STEM education, small business expansion, workforce training'
  },
  {
    key: 'introduction',
    label: 'Opening Statement',
    multiline: true
  },
  {
    key: 'initiativeSummary',
    label: 'Initiative Summary',
    multiline: true
  },
  {
    key: 'impactStatement',
    label: 'Community & Economic Impact',
    multiline: true
  },
  {
    key: 'budgetSnapshot',
    label: 'Budget Snapshot / Funding Request',
    multiline: true
  },
  {
    key: 'accountabilityPlan',
    label: 'Accountability & Compliance Plan',
    multiline: true
  },
  {
    key: 'closingRemark',
    label: 'Closing Remark',
    multiline: true
  }
];

const today = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric'
}).format(new Date());

export default function Page() {
  const [formState, setFormState] = useState<FormState>(defaultState);
  const [copied, setCopied] = useState(false);

  const handleChange = (key: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [key]: event.target.value
    }));
    setCopied(false);
  };

  const formattedLetter = useMemo(() => {
    return `\n${today}\n\n${formState.grantOrganization}\nState of Georgia\n\nRe: Strategic Support for ${formState.grantFocus}\n\nDear Review Committee,\n\n${formState.introduction}\n\n${formState.initiativeSummary}\n\n${formState.impactStatement}\n\n${formState.budgetSnapshot}\n\n${formState.accountabilityPlan}\n\n${formState.closingRemark}\n\nRespectfully submitted,\n\n${formState.applicantName}\n${formState.streetAddress}\n${formState.cityStateZip}\n${formState.email} | ${formState.phone}\n`;
  }, [formState]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedLetter.trimStart());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-10 px-6 py-12">
      <header className="space-y-4 text-center md:text-left">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Georgia Grant Approval Letter Builder
        </h1>
        <p className="text-base text-slate-600 sm:text-lg">
          Customize a polished letter that articulates your impact, readiness, and compliance for grant programs
          across the state of Georgia.
        </p>
      </header>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            {labeledFields.map(({ key, label, placeholder, multiline }) => (
              <label key={key} className={`flex flex-col gap-2 ${multiline ? 'md:col-span-2' : ''}`}>
                <span className="text-sm font-medium text-slate-700">{label}</span>
                {multiline ? (
                  <textarea
                    value={formState[key]}
                    onChange={handleChange(key)}
                    rows={4}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    placeholder={placeholder}
                  />
                ) : (
                  <input
                    value={formState[key]}
                    onChange={handleChange(key)}
                    type="text"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    placeholder={placeholder}
                  />
                )}
              </label>
            ))}
          </div>
        </form>

        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">
            <h2 className="text-lg font-semibold text-indigo-900">Submission Checklist</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-indigo-950/80">
              <li>Verify the letter aligns with the eligibility criteria for the target grant.</li>
              <li>Attach supporting documents such as budgets, resumes, or proof of Georgia residency.</li>
              <li>Review the final copy for accuracy before submitting to the funding organization.</li>
              <li>Retain a copy of all correspondence for your records.</li>
            </ul>
          </div>

          <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Letter Preview</h2>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-full border border-indigo-200 bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {copied ? 'Copied!' : 'Copy Letter'}
              </button>
            </div>
            <article className="flex-1 overflow-auto rounded-xl border border-slate-100 bg-slate-50 p-5 text-sm leading-6 text-slate-800">
              {formattedLetter.split('\n').map((line, index) => (
                <p key={`${line}-${index}`} className="whitespace-pre-wrap">
                  {line}
                </p>
              ))}
            </article>
            <p className="mt-4 text-xs text-slate-500">
              This generator provides a persuasive template. Confirm all statements are accurate and adjust to match
              the specific grant requirements before submission.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
