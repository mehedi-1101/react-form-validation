import { useState } from 'react'
import { useFormContext, useFieldArray, useWatch } from 'react-hook-form'
import JobRow from './JobRow'
import type { FormValues } from '../types'

interface Props {
  onNext: () => void
  onBack: () => void
}

const defaultJob = {
  organisation: '',
  role: '',
  description: '',
  startDate: '',
  endDate: '',
  currentlyWorking: false as const,
}

export default function StepExperience({ onNext, onBack }: Props) {
  const {
    register,
    trigger,
    control,
    setFocus,
    getFieldState,
  } = useFormContext<FormValues>()

  const { fields, append, remove } = useFieldArray({ control, name: 'jobs' })
  const hasExperience = useWatch({ control, name: 'hasExperience' })
  const [emptyJobsError, setEmptyJobsError] = useState<string | null>(null)

  type JobPath = `jobs.${number}.${'organisation' | 'role' | 'startDate' | 'endDate' | 'description'}`
  const jobFieldNames = ['organisation', 'role', 'startDate', 'endDate', 'description'] as const

  const handleNext = async () => {
    const valid = await trigger(
      hasExperience ? ['hasExperience', 'jobs'] : ['hasExperience']
    )
    if (!valid) {
      if (hasExperience) {
        outer: for (let i = 0; i < fields.length; i++) {
          for (const fname of jobFieldNames) {
            const path = `jobs.${i}.${fname}` as JobPath
            if (getFieldState(path).error) {
              setFocus(path)
              break outer
            }
          }
        }
      }
      return
    }

    if (hasExperience && fields.length === 0) {
      setEmptyJobsError('Add at least one job entry')
      return
    }

    setEmptyJobsError(null)
    onNext()
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Work Experience</h2>
        <p className="mt-1 text-sm text-gray-500">Tell us about your work history.</p>
      </div>

      <label className="flex cursor-pointer items-center gap-3">
        <input
          {...register('hasExperience', {
            onChange: () => setEmptyJobsError(null),
          })}
          type="checkbox"
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-gray-700">I have work experience</span>
      </label>

      {hasExperience && (
        <div className="flex flex-col gap-4">
          {fields.map((field, i) => (
            <JobRow key={field.id} index={i} onRemove={() => remove(i)} />
          ))}

          {emptyJobsError && (
            <p role="alert" className="text-sm text-red-600">
              {emptyJobsError}
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              append(defaultJob)
              setEmptyJobsError(null)
            }}
            className="self-start rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
          >
            + Add job
          </button>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
        >
          Next
        </button>
      </div>
    </div>
  )
}
