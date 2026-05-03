import { Fragment } from 'react'

const LABELS = ['Personal Info', 'Experience', 'Review']

interface Props {
  current: number
  total: number
}

export default function StepIndicator({ current, total }: Props) {
  return (
    <nav aria-label="Form progress">
      <ol className="flex items-start">
        {Array.from({ length: total }, (_, i) => {
          const step = i + 1
          const completed = current > step
          const active = current === step

          return (
            <Fragment key={step}>
              <li
                aria-current={active ? 'step' : undefined}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className={[
                    'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors duration-200',
                    completed
                      ? 'bg-blue-600 text-white'
                      : active
                      ? 'border-2 border-blue-600 bg-white text-blue-600'
                      : 'border-2 border-gray-300 bg-white text-gray-400',
                  ].join(' ')}
                >
                  {completed ? (
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step
                  )}
                </div>

                <span
                  className={[
                    'text-xs font-medium',
                    active
                      ? 'text-blue-600'
                      : completed
                      ? 'text-gray-600'
                      : 'text-gray-400',
                  ].join(' ')}
                >
                  {LABELS[i]}
                </span>
              </li>

              {step < total && (
                <div
                  className={[
                    'mt-4 h-0.5 flex-1 mx-3',
                    completed ? 'bg-blue-600' : 'bg-gray-200',
                  ].join(' ')}
                />
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
