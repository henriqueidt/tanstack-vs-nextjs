import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <section className="hero is-primary is-fullheight-with-navbar">
      <div className="hero-body">
        <div className="container has-text-centered">
          <p className="title is-1">🐶 TanStack Router POC</p>
          <p className="subtitle is-4">
            Typed search params + route loaders, data from dogapi.dog
          </p>
          <Link
            to="/dogs"
            search={{ sort: 'asc', page: 1 }}
            className="button is-white is-large is-rounded mt-4"
          >
            Browse dog breeds
          </Link>
        </div>
      </div>
    </section>
  )
}
