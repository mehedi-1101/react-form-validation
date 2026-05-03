import type { FormValues, JobEntry } from '../types'

interface Props {
  data: FormValues
  onReset: () => void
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

export default function SuccessScreen({ data, onReset }: Props) {
  return (
    <div className="flex flex-col items-center gap-6 py-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900">Application submitted!</h2>
        <p className="mt-1 text-sm text-gray-500">
          Thanks, {data.firstName}. We'll be in touch at {data.email}.
        </p>
      </div>

      <div className="w-full text-left flex flex-col gap-5">
        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Personal Information
          </h3>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">First name</dt>
              <dd className="mt-0.5 text-sm text-gray-900">{data.firstName}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Last name</dt>
              <dd className="mt-0.5 text-sm text-gray-900">{data.lastName}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Email</dt>
              <dd className="mt-0.5 text-sm text-gray-900">{data.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Phone</dt>
              <dd className="mt-0.5 text-sm text-gray-900">{data.phone}</dd>
            </div>
            {data.linkedin && (
              <div className="col-span-2">
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">LinkedIn</dt>
                <dd className="mt-0.5 text-sm text-gray-900 break-all">{data.linkedin}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Work Experience
          </h3>
          {data.hasExperience && data.jobs?.length ? (
            <div className="flex flex-col gap-3">
              {data.jobs.map((job, i) => (
                <JobCard key={i} job={job} />
              ))}
            </div>
          ) : (
            <p className="text-sm italic text-gray-400">No prior work experience</p>
          )}
        </section>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
      >
        Apply again
      </button>
    </div>
  )
}
