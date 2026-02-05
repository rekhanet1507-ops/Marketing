import Link from 'next/link';
import { blogPosts } from '../posts';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
    return blogPosts.map((post) => ({
        id: post.id.toString(),
    }));
}

export default function BlogPost({ params }: { params: { id: string } }) {
    const post = blogPosts.find((p) => p.id.toString() === params.id);

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 py-24 px-4">
            <article className="max-w-3xl mx-auto">
                <div className="mb-12">
                    <Link href="/blog" className="text-blue-600 hover:text-blue-800 font-medium mb-6 inline-block transition">
                        ← Back to Insights
                    </Link>
                    <div className="flex items-center gap-4 text-sm text-slate-500 font-medium mb-4">
                        <span className="text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">{post.category}</span>
                        <span>{post.date}</span>
                        <span>{post.readTime}</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-8">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-bold">
                            {post.author[0]}
                        </div>
                        <div>
                            <p className="text-slate-900 dark:text-white font-medium">{post.author}</p>
                            <p className="text-sm text-slate-500">Author</p>
                        </div>
                    </div>
                </div>

                <div
                    className="prose prose-lg prose-slate dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </article>
        </div>
    );
}
