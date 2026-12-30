import { createFileRoute } from '@tanstack/react-router'
import { auth } from '#/lib/auth'

// export const Route = createFileRoute('/api/auth/$')({
//   server: {
//     handlers: {
//       GET: ({ request }) => auth.handler(request),
//       POST: ({ request }) => auth.handler(request),
//     },
//   },
// })

export const Route = createFileRoute('/api/auth/$')({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        return await auth.handler(request)
      },
      POST: async ({ request }: { request: Request }) => {
        return await auth.handler(request)
      },
    },
  },
})
