import { Link, createFileRoute } from '@tanstack/react-router'
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query'

import { fetchDogBreed } from '../lib/dogs'

const breedQuery = (breedId: string) =>
  queryOptions({
    queryKey: ['breed', breedId],
    queryFn: () => fetchDogBreed(breedId),
    staleTime: 10_000,
  })

export const Route = createFileRoute('/breed/$breedId')({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(breedQuery(params.breedId)),
  component: BreedPage,
})

function BreedPage() {
  const { breedId } = Route.useParams()
  const { data: breed } = useSuspenseQuery(breedQuery(breedId))

  return (
    <section className="section">
      <div className="container">
        <Link
          to="/dogs"
          search={{ sort: 'asc', page: 1 }}
          className="button is-light mb-5"
        >
          ← Back to breeds
        </Link>

        <div className="mb-4">
          <h1 className="title is-1 mb-2">{breed.name}</h1>
          {breed.hypoallergenic && (
            <span className="tag is-success is-light">hypoallergenic</span>
          )}
        </div>

        <p className="content is-medium">{breed.description}</p>

        <div className="columns mt-5">
          <Stat
            label="Lifespan"
            value={`${breed.life.min}–${breed.life.max} yrs`}
          />
          <Stat
            label="Male weight"
            value={`${breed.maleWeight.min}–${breed.maleWeight.max} kg`}
          />
          <Stat
            label="Female weight"
            value={`${breed.femaleWeight.min}–${breed.femaleWeight.max} kg`}
          />
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="column">
      <div className="box has-text-centered">
        <p className="heading has-text-grey">{label}</p>
        <p className="title is-4">{value}</p>
      </div>
    </div>
  )
}
