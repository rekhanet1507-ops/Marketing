import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            Elevate
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/" className="hover:text-blue-600 transition px-3 py-2 rounded-md font-medium">
                                Home
                            </Link>
                            <Link href="/blog" className="hover:text-blue-600 transition px-3 py-2 rounded-md font-medium">
                                Blog
                            </Link>
                            <Link href="#" className="bg-blue-600 text-white hover:bg-blue-700 transition px-4 py-2 rounded-full font-medium">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
