import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { toast } from 'sonner'
import { submitApplication } from '../lib/mockApi'
import type { FormValues, JobEntry } from '../types'

interface Props {
  onBack: () => void
  onSubmit: (data: FormValues) => void
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-0.5 text-sm text-gray-900">{value}</dd>
    </div>
  )
}

function formatDate(d: string): string {
  if (!d) return ''
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function JobCard({ job }: { job: JobEntry }) {
  const dateRange = job.currentlyWorking
    ? `${formatDate(job.startDate)} — Present`
    : `${formatDate(job.startDate)} — ${formatDate(job.endDate ?? '')}`

  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-900">{job.role}</p>
          <p className="text-sm text-gray-500">{job.organisation}</p>
        </div>
        <span className="shrink-0 text-xs text-gray-400">{dateRange}</span>
      </div>
      {job.description && (
        <p className="mt-2 text-sm text-gray-500">{job.description}</p>
      )}
    </div>
  )
}

export default function StepReview({ onBack, onSubmit }: Props) {
  const { getValues } = useFormContext<FormValues>()
  const [submitting, setSubmitting] = useState(false)

  const values = getValues()

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      await submitApplication(values)
      onSubmit(values)
    } catch {
      toast.error('Submission failed — please try again')
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Review your application</h2>
        <p className="mt-1 text-sm text-gray-500">Check your details before submitting.</p>
      </div>

      <section className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Personal Information
        </h3>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <Field label="First name" value={values.firstName} />
          <Field label="Last name" value={values.lastName} />
          <Field label="Email" value={values.email} />
          <Field label="Phone" value={values.phone} />
          {values.linkedin && (
            <div className="col-span-2">
              <Field label="LinkedIn" value={values.linkedin} />
            </div>
          )}
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Work Experience
        </h3>
        {values.hasExperience && values.jobs?.length ? (
          <div className="flex flex-col gap-3">
            {values.jobs.map((job, i) => (
              <JobCard key={i} job={job} />
            ))}
          </div>
        ) : (
          <p className="text-sm italic text-gray-400">No prior work experience</p>
        )}
      </section>

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
        >
          {submitting ? 'Submitting…' : 'Submit application'}
        </button>
      </div>
    </div>
  )
}
