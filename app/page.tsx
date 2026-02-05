import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-between">
            {/* Hero Section */}
            <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-b from-transparent to-white dark:to-slate-900 text-center px-4">
                <div className="max-w-5xl mx-auto space-y-8">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 pb-2">
                        Elevate Your Brand <br /> in the Digital Age
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        We craft data-driven marketing strategies that drive real growth. From SEO to Social Media, we are your partners in success.
                    </p>
                    <div className="flex gap-4 justify-center pt-4">
                        <Link href="/blog" className="px-8 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-blue-500/25">
                            Read Our Insights
                        </Link>
                        <button className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition font-semibold">
                            Get Started
                        </button>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="w-full py-20 px-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Our Expertise</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "SEO Optimization", desc: "Rank higher and get found by the right audience." },
                            { title: "Content Marketing", desc: "Engaging content that tells your brand's story." },
                            { title: "Social Media", desc: "Build a loyal community around your brand." },
                        ].map((service, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none hover:translate-y-[-4px] transition duration-300">
                                <h3 className="text-xl font-bold mb-4 text-blue-600">{service.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
