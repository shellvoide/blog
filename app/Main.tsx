import Link from '@/components/Link'
import Image from 'next/image'
import LogoPng from '@/data/logo.png'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'

export const POSTS_PER_PAGE = 15

function TagList({ tags = [], max = 3 }: { tags?: string[]; max?: number }) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-gray-400 uppercase dark:text-gray-500">
      {tags.slice(0, max).map((tag) => (
        <span key={tag}>{tag.split(' ').join('-')}</span>
      ))}
    </div>
  )
}

const pageHref = (page: number) => (page === 1 ? '/' : `/page/${page}`)

const PILL = 'inline-flex items-center gap-1.5 rounded-full text-sm font-semibold transition-colors'
const PILL_IDLE =
  'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:text-primary-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-primary-400'
const PILL_OFF = 'cursor-default text-gray-300 dark:text-gray-700'

function HomePagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  const step = `${PILL} px-5 py-2.5`
  const num = `${PILL} size-10 justify-center`
  return (
    <nav
      aria-label="Pagination"
      className="mt-12 flex flex-wrap items-center justify-between gap-4"
    >
      {currentPage > 1 ? (
        <Link href={pageHref(currentPage - 1)} rel="prev" className={`${step} ${PILL_IDLE}`}>
          <span aria-hidden>←</span> Newer
        </Link>
      ) : (
        <span aria-disabled="true" className={`${step} ${PILL_OFF}`}>
          <span aria-hidden>←</span> Newer
        </span>
      )}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) =>
          page === currentPage ? (
            <span key={page} aria-current="page" className={`${num} bg-primary-600 text-white`}>
              {page}
            </span>
          ) : (
            <Link
              key={page}
              href={pageHref(page)}
              aria-label={`Page ${page}`}
              className={`${num} ${PILL_IDLE}`}
            >
              {page}
            </Link>
          )
        )}
      </div>
      {currentPage < totalPages ? (
        <Link href={pageHref(currentPage + 1)} rel="next" className={`${step} ${PILL_IDLE}`}>
          Older <span aria-hidden>→</span>
        </Link>
      ) : (
        <span aria-disabled="true" className={`${step} ${PILL_OFF}`}>
          Older <span aria-hidden>→</span>
        </span>
      )}
    </nav>
  )
}

export default function Home({ posts, totalPosts, pagination }) {
  const isFirstPage = pagination.currentPage === 1
  // Page 1 leads with the latest post as the featured card; later pages are grid only
  const featured = isFirstPage ? posts[0] : undefined
  const rest = isFirstPage ? posts.slice(1) : posts
  // Later pages have no hero, so the grid heading becomes the page's h1
  const GridHeading = isFirstPage ? 'h2' : 'h1'

  return (
    <div className="pb-16">
      {/* Hero */}
      {isFirstPage && (
        <section className="relative isolate">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[24rem] dark:opacity-25"
            style={{
              backgroundImage: 'radial-gradient(var(--color-gray-200) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 75%)',
              maskImage: 'linear-gradient(to bottom, black, transparent 75%)',
            }}
          />

          <div className="pt-8 pb-10 sm:pt-10 sm:pb-14">
            <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl md:leading-[1.05] dark:text-gray-100">
              Offensive security,{' '}
              <span className="text-primary-600 dark:text-primary-400">shown in full.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
              {siteMetadata.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {featured && (
                <Link
                  href={`/${featured.slug}`}
                  className="bg-primary-600 hover:bg-primary-700 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Read the latest writeup
                  <span aria-hidden>→</span>
                </Link>
              )}
              <Link
                href="https://shellvoide.com"
                className="hover:text-primary-600 dark:hover:text-primary-400 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 transition-colors dark:text-gray-300"
              >
                Explore Shellvoide
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured post */}
      {featured && (
        <section>
          <Link
            href={`/${featured.slug}`}
            className="group block rounded-3xl bg-gray-50 p-7 transition-colors duration-200 hover:bg-gray-100 sm:p-9 dark:bg-gray-900 dark:hover:bg-gray-800"
          >
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wide uppercase">
              <span className="text-primary-600 dark:text-primary-400">Latest</span>
              <span className="text-gray-300 dark:text-gray-600">·</span>
              <time className="text-gray-500 dark:text-gray-400" dateTime={featured.date}>
                {formatDate(featured.date, siteMetadata.locale)}
              </time>
            </div>
            <h2 className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-4 text-2xl font-bold tracking-tight text-gray-900 transition-colors sm:text-3xl sm:leading-tight dark:text-gray-100">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-600 dark:text-gray-400">
              {featured.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <TagList tags={featured.tags} />
              <span className="text-primary-600 dark:text-primary-400 inline-flex items-center gap-1.5 text-sm font-semibold">
                Read more
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Grid of remaining posts */}
      {rest.length > 0 && (
        <section className={isFirstPage ? 'pt-14' : 'pt-6'}>
          <div className="flex items-end justify-between gap-4">
            <GridHeading className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              {isFirstPage ? 'More writeups' : 'Older writeups'}
            </GridHeading>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {totalPosts} posts
              {pagination.totalPages > 1 &&
                ` · page ${pagination.currentPage} of ${pagination.totalPages}`}
            </span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/${post.slug}`}
                className="group flex flex-col rounded-2xl bg-gray-50 p-6 transition-colors duration-200 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800"
              >
                <time
                  className="text-xs font-medium tracking-wide text-gray-500 dark:text-gray-400"
                  dateTime={post.date}
                >
                  {formatDate(post.date, siteMetadata.locale)}
                </time>
                <h3 className="group-hover:text-primary-700 dark:group-hover:text-primary-400 mt-2 text-lg font-bold tracking-tight text-gray-900 transition-colors dark:text-gray-100">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {post.summary}
                </p>
                <div className="mt-5">
                  <TagList tags={post.tags} max={2} />
                </div>
              </Link>
            ))}
          </div>
          {pagination.totalPages > 1 && (
            <HomePagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
            />
          )}
        </section>
      )}

      {/* CTA band */}
      <section className="pt-16">
        <div className="bg-primary-50 dark:bg-primary-950/40 relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <Image
            src={LogoPng}
            alt=""
            aria-hidden
            width={280}
            height={330}
            className="pointer-events-none absolute -right-8 -bottom-10 w-56 opacity-[0.06] select-none sm:w-72"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-gray-100">
              Want a run like this against your own stack?
            </h2>
            <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
              Powered by KLUE and a certified team, Shellvoide finds the security gaps across your
              apps, cloud, and systems, and delivers full penetration tests in hours, not days, so
              you can fix what matters before anyone else finds it.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="https://shellvoide.com/book"
                className="bg-primary-600 hover:bg-primary-700 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Book a pentest
                <span aria-hidden>→</span>
              </Link>
              <Link
                href={`mailto:${siteMetadata.email}`}
                className="hover:text-primary-600 dark:hover:text-primary-400 text-sm font-semibold text-gray-700 transition-colors dark:text-gray-300"
              >
                {siteMetadata.email}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
