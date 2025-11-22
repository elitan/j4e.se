import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      {post.date && (
        <time className="text-sm text-gray-600 block mb-6">{post.date}</time>
      )}
      <div className="prose prose-sm max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
