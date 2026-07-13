import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

import DogList from '../components/DogList'
import { fetchDogBreeds } from '../lib/dogs'

const dogSearchSchema = z.object({
  hypoallergenic: z.boolean().optional(),
  sort: z.enum(['asc', 'desc']).default('asc'),
  page: z.number().catch(1),
})

export const Route = createFileRoute('/dogs')({
  validateSearch: dogSearchSchema,
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: async ({ deps }) => fetchDogBreeds(deps.page),
  component: DogsPage,
})

function DogsPage() {
  const { hypoallergenic, sort, page } = Route.useSearch()
  const breeds = Route.useLoaderData()

  return (
    <DogList
      data={breeds}
      hypoallergenic={hypoallergenic}
      sort={sort}
      page={page}
    />
  )
}
