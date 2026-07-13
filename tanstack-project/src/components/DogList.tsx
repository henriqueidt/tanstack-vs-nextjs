import { Link } from '@tanstack/react-router'

import type { DogBreedsPage } from '../lib/dogs'

type DogListProps = {
  data: DogBreedsPage
  hypoallergenic?: boolean
  sort: 'asc' | 'desc'
  page: number
}

export default function DogList({
  data,
  hypoallergenic,
  sort,
  page,
}: DogListProps) {
  const breeds = data.breeds
    .filter((b) =>
      hypoallergenic === undefined ? true : b.hypoallergenic === hypoallergenic,
    )
    .sort((a, b) =>
      sort === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name),
    )

  const prevPage = Math.max(1, page - 1)
  const nextPage = Math.min(data.totalPages, page + 1)

  return (
    <section className="section">
      <div className="container">
        <div className="level is-mobile mb-5">
          <div className="level-left">
            <div>
              <h1 className="title is-2 mb-1">Dog breeds</h1>
              <p className="subtitle is-6 has-text-grey">
                {data.totalRecords} breeds · page {page} of {data.totalPages}
              </p>
            </div>
          </div>
          <div className="level-right">
            <Link to="/" className="button is-light">
              ← Home
            </Link>
          </div>
        </div>

        <div className="field is-grouped is-grouped-multiline mb-5">
          <p className="control">
            <span className="buttons has-addons">
              <Link
                to="/dogs"
                search={{ sort, page }}
                className={`button ${hypoallergenic === undefined ? 'is-link is-selected' : ''}`}
              >
                All
              </Link>
              <Link
                to="/dogs"
                search={{ hypoallergenic: true, sort, page }}
                className={`button ${hypoallergenic === true ? 'is-link is-selected' : ''}`}
              >
                Hypoallergenic
              </Link>
              <Link
                to="/dogs"
                search={{ hypoallergenic: false, sort, page }}
                className={`button ${hypoallergenic === false ? 'is-link is-selected' : ''}`}
              >
                Non-hypoallergenic
              </Link>
            </span>
          </p>
          <p className="control">
            <Link
              to="/dogs"
              search={{
                hypoallergenic,
                sort: sort === 'asc' ? 'desc' : 'asc',
                page,
              }}
              className="button is-info is-light"
            >
              Sort: {sort === 'asc' ? 'A → Z' : 'Z → A'}
            </Link>
          </p>
        </div>

        <div className="columns is-multiline">
          {breeds.map((b) => (
            <div key={b.id} className="column is-one-third">
              <div className="card" style={{ height: '100%' }}>
                <div className="card-content">
                  <div className="mb-2">
                    <Link
                      to="/breed/$breedId"
                      params={{ breedId: b.id }}
                      className="title is-5"
                    >
                      {b.name}
                    </Link>
                    {b.hypoallergenic && (
                      <span className="tag is-success is-light ml-2">
                        hypoallergenic
                      </span>
                    )}
                  </div>
                  <p className="content is-small">{b.description}</p>
                  <span className="tag is-info is-light">
                    lifespan {b.life.min}–{b.life.max} yrs
                  </span>
                </div>
              </div>
            </div>
          ))}
          {breeds.length === 0 && (
            <div className="column">
              <div className="notification is-warning is-light">
                No breeds match this filter on this page.
              </div>
            </div>
          )}
        </div>

        <nav
          className="pagination is-centered mt-5"
          role="navigation"
          aria-label="pagination"
        >
          <Link
            to="/dogs"
            search={{ hypoallergenic, sort, page: prevPage }}
            className="pagination-previous"
            disabled={page <= 1}
          >
            ← Previous
          </Link>
          <Link
            to="/dogs"
            search={{ hypoallergenic, sort, page: nextPage }}
            className="pagination-next"
            disabled={page >= data.totalPages}
          >
            Next →
          </Link>
        </nav>
      </div>
    </section>
  )
}
