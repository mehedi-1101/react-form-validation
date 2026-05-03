import type { FormValues } from '../types'

interface Props {
  data: FormValues
  onReset: () => void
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

      <dl className="w-full grid grid-cols-2 gap-x-6 gap-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4 text-left">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Name</dt>
          <dd className="mt-0.5 text-sm text-gray-900">{data.firstName} {data.lastName}</dd>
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
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">LinkedIn</dt>
            <dd className="mt-0.5 text-sm text-gray-900 break-all">{data.linkedin}</dd>
          </div>
        )}
        <div className="col-span-2">
          <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">Experience</dt>
          <dd className="mt-0.5 text-sm text-gray-900">
            {data.hasExperience && data.jobs?.length
              ? `${data.jobs.length} job${data.jobs.length > 1 ? 's' : ''} listed`
              : 'No prior work experience'}
          </dd>
        </div>
      </dl>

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
