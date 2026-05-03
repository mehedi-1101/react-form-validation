import { useFormContext, useWatch } from 'react-hook-form'
import FormField from './FormField'
import type { FormValues } from '../types'

const inputClass = [
  'w-full rounded-lg border border-gray-300 bg-white',
  'px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400',
  'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
  'aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-100',
  'disabled:bg-gray-100 disabled:cursor-not-allowed',
  'transition-shadow duration-150',
].join(' ')

interface Props {
  index: number
  onRemove: () => void
}

export default function JobRow({ index, onRemove }: Props) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<FormValues>()

  const startDate      = useWatch({ control, name: `jobs.${index}.startDate` as `jobs.${number}.startDate` })
  const endDate        = useWatch({ control, name: `jobs.${index}.endDate` as `jobs.${number}.endDate` })
  const currentlyWorking = useWatch({ control, name: `jobs.${index}.currentlyWorking` as `jobs.${number}.currentlyWorking` })

  const jobErrors = errors.jobs?.[index]

  const duration = (() => {
    if (!startDate) return null
    const end = currentlyWorking ? new Date() : (endDate ? new Date(endDate) : null)
    if (!end) return null
    const start = new Date(startDate)
    if (end <= start) return null
    const totalMonths =
      (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
    const years = Math.floor(totalMonths / 12)
    const months = totalMonths % 12
    if (years === 0) return `${months} mo`
    if (months === 0) return `${years} yr`
    return `${years} yr ${months} mo`
  })()

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Job {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-sm text-red-500 hover:text-red-700 transition-colors duration-150"
        >
          Remove
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          id={`jobs.${index}.organisation`}
          label="Organisation"
          error={jobErrors?.organisation?.message}
        >
          <input
            {...register(`jobs.${index}.organisation` as `jobs.${number}.organisation`)}
            id={`jobs.${index}.organisation`}
            type="text"
            aria-invalid={!!jobErrors?.organisation}
            aria-describedby={jobErrors?.organisation ? `jobs.${index}.organisation-error` : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField
          id={`jobs.${index}.role`}
          label="Role"
          error={jobErrors?.role?.message}
        >
          <input
            {...register(`jobs.${index}.role` as `jobs.${number}.role`)}
            id={`jobs.${index}.role`}
            type="text"
            aria-invalid={!!jobErrors?.role}
            aria-describedby={jobErrors?.role ? `jobs.${index}.role-error` : undefined}
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField
        id={`jobs.${index}.description`}
        label="Description"
        error={jobErrors?.description?.message}
        optional
      >
        <textarea
          {...register(`jobs.${index}.description` as `jobs.${number}.description`)}
          id={`jobs.${index}.description`}
          rows={3}
          aria-invalid={!!jobErrors?.description}
          aria-describedby={jobErrors?.description ? `jobs.${index}.description-error` : undefined}
          className={`${inputClass} resize-none`}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          id={`jobs.${index}.startDate`}
          label="Start date"
          error={jobErrors?.startDate?.message}
        >
          <input
            {...register(`jobs.${index}.startDate` as `jobs.${number}.startDate`)}
            id={`jobs.${index}.startDate`}
            type="date"
            aria-invalid={!!jobErrors?.startDate}
            aria-describedby={jobErrors?.startDate ? `jobs.${index}.startDate-error` : undefined}
            className={inputClass}
          />
        </FormField>

        {!currentlyWorking && (
          <FormField
            id={`jobs.${index}.endDate`}
            label="End date"
            error={jobErrors?.endDate?.message}
          >
            <input
              {...register(`jobs.${index}.endDate` as `jobs.${number}.endDate`)}
              id={`jobs.${index}.endDate`}
              type="date"
              aria-invalid={!!jobErrors?.endDate}
              aria-describedby={jobErrors?.endDate ? `jobs.${index}.endDate-error` : undefined}
              className={inputClass}
            />
          </FormField>
        )}
      </div>

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
          <input
            {...register(`jobs.${index}.currentlyWorking` as `jobs.${number}.currentlyWorking`)}
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          Currently working here
        </label>

        {duration && (
          <span className="text-xs text-gray-400">{duration}</span>
        )}
      </div>
    </div>
  )
}
