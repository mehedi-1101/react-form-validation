import { useState } from 'react'
import type { UseFormSetError, UseFormClearErrors } from 'react-hook-form'
import { checkEmailUnique } from '../lib/mockApi'
import type { FormValues } from '../types'

export type EmailStatus = 'idle' | 'checking' | 'available' | 'taken'

export function useEmailCheck(
  setError: UseFormSetError<FormValues>,
  clearErrors: UseFormClearErrors<FormValues>
) {
  const [status, setStatus] = useState<EmailStatus>('idle')

  const checkEmail = async (email: string) => {
    setStatus('checking')
    try {
      const isUnique = await checkEmailUnique(email)
      if (isUnique) {
        clearErrors('email')
        setStatus('available')
      } else {
        setError('email', { message: 'Email already registered' })
        setStatus('taken')
      }
    } catch {
      setStatus('idle')
    }
  }

  const reset = () => {
    setStatus('idle')
    clearErrors('email')
  }

  return { status, checkEmail, reset }
}
