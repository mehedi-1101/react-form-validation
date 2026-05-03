const TAKEN_EMAILS = ['test@test.com', 'user@example.com']

export async function checkEmailUnique(email: string): Promise<boolean> {
  await new Promise(r => setTimeout(r, 500))
  return !TAKEN_EMAILS.includes(email)
}

export async function submitApplication(_data: unknown): Promise<void> {
  await new Promise(r => setTimeout(r, 800))
  if (Math.random() < 0.3) {
    throw new Error('Server error — please try again')
  }
}
