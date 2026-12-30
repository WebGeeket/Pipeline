import { SignupForm } from '@/components/sign-up'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-8">
      <div className="w-full max-w-md">
        <SignupForm />
      </div>
    </div>
  )
}
