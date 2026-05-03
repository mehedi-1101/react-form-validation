import { useFormContext } from 'react-hook-form'
import FormField from './FormField'
import { useEmailCheck } from '../hooks/useEmailCheck'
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
  onNext: () => void
}

export default function StepPersonalInfo({ onNext }: Props) {
  const {
    register,
    trigger,
    setError,
    clearErrors,
    setFocus,
    getFieldState,
    formState: { errors },
  } = useFormContext<FormValues>()

  const { status, checkEmail, reset } = useEmailCheck(setError, clearErrors)

  const handleNext = async () => {
    const valid = await trigger(['firstName', 'lastName', 'email', 'phone', 'linkedin'])
    if (!valid) {
      const fields = ['firstName', 'lastName', 'email', 'phone', 'linkedin'] as const
      for (const field of fields) {
        if (getFieldState(field).error) {
          setFocus(field)
          break
        }
      }
      return
    }
    if (status !== 'checking') onNext()
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
        <p className="mt-1 text-sm text-gray-500">Tell us a bit about yourself.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField id="firstName" label="First name" error={errors.firstName?.message}>
          <input
            {...register('firstName')}
            id="firstName"
            type="text"
            autoComplete="given-name"
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            className={inputClass}
          />
        </FormField>

        <FormField id="lastName" label="Last name" error={errors.lastName?.message}>
          <input
            {...register('lastName')}
            id="lastName"
            type="text"
            autoComplete="family-name"
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            className={inputClass}
          />
        </FormField>
      </div>

      <FormField id="email" label="Email address" error={errors.email?.message}>
        <div className="relative">
          <input
            {...register('email', {
              onChange: () => { if (status === 'taken') reset() },
            })}
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass}
            onBlur={async (e) => {
              const valid = await trigger('email')
              if (valid && e.target.value) checkEmail(e.target.value)
            }}
          />

          {status === 'checking' && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              <svg
                className="h-4 w-4 animate-spin text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
            </span>
          )}

          {status === 'available' && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              <svg className="h-4 w-4 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
              </svg>
            </span>
          )}
        </div>
      </FormField>

      <FormField id="phone" label="Phone number" error={errors.phone?.message}>
        <input
          {...register('phone')}
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+880 1712 345678"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField id="linkedin" label="LinkedIn URL" error={errors.linkedin?.message} optional>
        <input
          {...register('linkedin')}
          id="linkedin"
          type="url"
          autoComplete="url"
          placeholder="https://linkedin.com/in/yourname"
          aria-invalid={!!errors.linkedin}
          aria-describedby={errors.linkedin ? 'linkedin-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={handleNext}
          disabled={status === 'checking'}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150"
        >
          Next
        </button>
      </div>
    </div>
  )
}
