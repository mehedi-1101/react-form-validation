import React from 'react'

interface FormFieldProps {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}

export default function FormField({ id, label, error, optional = false, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
        {optional && (
          <span className="ml-1 font-normal text-gray-400">(optional)</span>
        )}
      </label>

      {children}

      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
