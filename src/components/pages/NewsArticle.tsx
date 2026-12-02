import Navbar from "@/components/Navbar"
import { PortableText } from "next-sanity";
import Link from "next/link"
import { urlFor } from "@/sanity/lib/image"
import { formatDate } from "@/lib/formatDate"
import { ArrowLeft, Calendar } from "lucide-react"
import Carousel from "@/components/Carousel";

export default function NewsArticle({ post, welsh = false }: { post: any, welsh?: boolean }) {
  const title = post.title ?? ""

  return (
    <div>
      <Navbar background={true} welsh={welsh} />

      <article className="flex flex-col sm:gap-8 gap-5 max-w-5xl mx-auto pb-12 sm:pt-8 pt-5 lg:px-0 px-3">
        <Link href={welsh ? "/cy/news" : "/news"}>
          <button className="flex w-fit gap-1 items-center font-medium text-sm text-foreground/75 select-none hover:text-primary cursor-pointer">
            <ArrowLeft size={15} /> {welsh ? "Yn ôl i Newyddion" : "Back to News"}
          </button>
        </Link>

        <div className="flex gap-5">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            {post.category || "NEWS"}
          </span>
          {post.publishedAt && (
            <span className="flex items-center gap-1.5 text-sm text-foreground/65">
              <Calendar className="h-4 w-4" />
              {formatDate(post.publishedAt)}
            </span>
          )}
        </div>

        <h1 className="max-w-2xl text-foreground md:text-5xl text-3xl font-bold font-serif tracking-tight lg:leading-14">
          {title}
        </h1>

        {post.summary && <p className="text-foreground/75 text-lg">{post.summary}</p>}

        <Carousel
          images={
            Array.isArray(post.mainImage)
              ? post.mainImage
                .filter((img: any) => img?.asset)
                .map((img: any, i: number) => ({
                  src: urlFor(img).width(1200).height(675).url(),
                  alt: `${title} image ${i + 1}`,
                }))
              : []
          }
        />

        <div className="prose max-w-none w-full mt-2">
          {Array.isArray(post.body) && <PortableText value={post.body} />}
        </div>
      </article>
    </div>
  )
}
