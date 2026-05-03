import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { formSchema } from './schema'
import type { FormValues } from './types'
import StepIndicator from './components/StepIndicator'
import StepPersonalInfo from './components/StepPersonalInfo'
import StepExperience from './components/StepExperience'
import StepReview from './components/StepReview'
import SuccessScreen from './components/SuccessScreen'

const defaultValues: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  linkedin: '',
  hasExperience: false,
  jobs: [],
}

export default function App() {
  const [step, setStep] = useState(1)
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)

  const methods = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const handleReset = () => {
    methods.reset(defaultValues)
    setSubmittedData(null)
    setStep(1)
  }

  if (submittedData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <SuccessScreen data={submittedData} onReset={handleReset} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <FormProvider {...methods}>
          <StepIndicator current={step} total={3} />

          <form onSubmit={(e) => e.preventDefault()} className="mt-8">
            {step === 1 && (
              <StepPersonalInfo onNext={() => setStep(2)} />
            )}
            {step === 2 && (
              <StepExperience onBack={() => setStep(1)} onNext={() => setStep(3)} />
            )}
            {step === 3 && (
              <StepReview
                onBack={() => setStep(2)}
                onSubmit={(data) => setSubmittedData(data)}
              />
            )}
          </form>
        </FormProvider>
      </div>
    </div>
  )
}
