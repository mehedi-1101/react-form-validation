import { z } from 'zod'

export const personalInfoSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName:  z.string().min(2, 'Last name must be at least 2 characters'),
  email:     z.string().email('Enter a valid email address'),
  phone:     z
    .string()
    .min(7, 'Enter a valid phone number')
    .regex(/^\+?[\d\s\-().]+$/, 'Enter a valid phone number'),
  linkedin:  z
    .string()
    .url('Enter a full URL (e.g. https://linkedin.com/in/yourname)')
    .or(z.literal('')),
})

export const jobSchema = z.object({
  organisation:     z.string().min(1, 'Organisation name is required'),
  role:             z.string().min(1, 'Role is required'),
  description:      z.string().optional(),
  startDate:        z.string().min(1, 'Start date is required'),
  endDate:          z.string().optional(),
  currentlyWorking: z.boolean(),
}).refine(
  (data) => {
    if (data.currentlyWorking) return true
    if (!data.endDate) return false
    return new Date(data.endDate) > new Date(data.startDate)
  },
  { message: 'End date must be after start date', path: ['endDate'] }
)

export const experienceSchema = z.object({
  hasExperience: z.boolean(),
  jobs:          z.array(jobSchema).optional(),
})

export const formSchema = personalInfoSchema.merge(experienceSchema)
