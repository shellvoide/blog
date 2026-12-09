import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { genPageMetadata } from 'app/seo'
import Main, { POSTS_PER_PAGE } from '../../Main'

export const dynamicParams = false

export const generateStaticParams = async () => {
  const totalPages = Math.ceil(allCoreContent(allBlogs).length / POSTS_PER_PAGE)
  // Page 1 is the homepage itself
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: (i + 2).toString(),
  }))
}

export async function generateMetadata(props: {
  params: Promise<{ page: string }>
}): Promise<Metadata> {
  const { page } = await props.params
  const totalPages = Math.ceil(allCoreContent(allBlogs).length / POSTS_PER_PAGE)
  return genPageMetadata({
    title: `Writeups, page ${page}`,
    description: `Older Shellvoide writeups on AI-driven penetration testing, vulnerability research, and application security. Page ${page} of ${totalPages}.`,
  })
}

export default async function HomePaginated(props: { params: Promise<{ page: string }> }) {
  const { page } = await props.params
  const pageNumber = Number(page)
  const posts = allCoreContent(sortPosts(allBlogs))
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)

  if (!Number.isInteger(pageNumber) || pageNumber < 2 || pageNumber > totalPages) {
    return notFound()
  }

  return (
    <Main
      posts={posts.slice(POSTS_PER_PAGE * (pageNumber - 1), POSTS_PER_PAGE * pageNumber)}
      totalPosts={posts.length}
      pagination={{ currentPage: pageNumber, totalPages }}
    />
  )
}
