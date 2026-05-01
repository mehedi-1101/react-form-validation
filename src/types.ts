import { z } from 'zod'
import { formSchema, jobSchema } from './schema'

export type FormValues = z.infer<typeof formSchema>
export type JobEntry   = z.infer<typeof jobSchema>
