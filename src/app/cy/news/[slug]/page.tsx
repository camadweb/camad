import { notFound } from "next/navigation"
import { getPost } from "@/sanity/lib/client"
import NewsArticle from "@/components/pages/NewsArticle"

export const revalidate = 60

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug, 'cy')

  if (!post) notFound()

  return <NewsArticle post={post} welsh={true} />
}
