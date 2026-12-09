import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Main, { POSTS_PER_PAGE } from './Main'

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  return (
    <Main
      posts={posts.slice(0, POSTS_PER_PAGE)}
      totalPosts={posts.length}
      pagination={{ currentPage: 1, totalPages: Math.ceil(posts.length / POSTS_PER_PAGE) }}
    />
  )
}
