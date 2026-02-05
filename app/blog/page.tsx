import Link from 'next/link';
import { blogPosts } from './posts';

export default function Blog() {
    return (
        <div className="w-full py-24 px-4 bg-slate-50 dark:bg-slate-950 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 mb-4">
                        Our Latest Insights
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        Expert knowledge to help your business grow.
                    </p>
                </div>

                <div className="space-y-8">
                    {blogPosts.map((post) => (
                        <article key={post.id} className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm hover:shadow-md transition border border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-4 text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
                                <span className="bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full">{post.category}</span>
                                <span className="text-slate-400">•</span>
                                <span>{post.date}</span>
                                <span className="text-slate-400">•</span>
                                <span>{post.readTime}</span>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 hover:text-blue-600 transition">
                                <Link href={`/blog/${post.id}`}>{post.title}</Link>
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                                {post.excerpt}
                            </p>
                            <Link href={`/blog/${post.id}`} className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition">
                                Read Article
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
