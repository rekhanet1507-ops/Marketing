export interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    readTime: string;
    category: string;
    author: string;
}

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "The Future of Digital Marketing in 2024",
        excerpt: "Discover the emerging trends that will shape the marketing landscape this year, from AI-driven analytics to hyper-personalization.",
        content: `
      <p>The digital marketing landscape is constantly evolving, and 2024 is shaping up to be a pivotal year. With the rapid advancement of Artificial Intelligence (AI) and Machine Learning (ML), marketers have more tools than ever to understand and engage their audiences.</p>
      
      <h3>AI-Driven Personalization</h3>
      <p>Gone are the days of generic email blasts. Today's consumers expect hyper-personalized experiences. AI algorithms can now analyze vast amounts of data to predict user behavior and deliver content that resonates on an individual level.</p>

      <h3>Voice Search Optimization</h3>
      <p>As smart speakers become ubiquitous, optimizing for voice search is no longer optional. Brands need to adapt their SEO strategies to capture conversational queries.</p>

      <h3>Video Content Dominance</h3>
      <p>Short-form video content continues to rule social media platforms. Authenticity and storytelling are key to standing out in a crowded feed.</p>
    `,
        date: "Mar 15, 2024",
        readTime: "5 min read",
        category: "Strategy",
        author: "Sarah Johnson"
    },
    {
        id: 2,
        title: "Mastering SEO: A Guide for Beginners",
        excerpt: "Learn the fundamentals of Search Engine Optimization and how to get your website ranking on the first page of Google.",
        content: `
      <p>Search Engine Optimization (SEO) can seem daunting, but the core principles remain consistent: provide value to your users. Here is a breakdown of the essentials.</p>

      <h3>Keyword Research</h3>
      <p>Understanding what your audience is searching for is the first step. Tools like Google Keyword Planner can help you identify high-intent keywords.</p>

      <h3>On-Page SEO</h3>
      <p>Optimize your title tags, meta descriptions, and header tags. Ensure your content is readable and structured logically.</p>

      <h3>Technical SEO</h3>
      <p>Site speed, mobile-friendliness, and secure connections (HTTPS) are critical factors that search engines prioritize.</p>
    `,
        date: "Mar 10, 2024",
        readTime: "8 min read",
        category: "SEO",
        author: "Michael Chen"
    },
    {
        id: 3,
        title: "Social Media Metrics That Actually Matter",
        excerpt: "Stop chasing vanity metrics. Focus on the data that drives real business growth and ROI.",
        content: `
      <p>It's easy to get caught up in likes and followers, but does that translate to revenue? Let's look at the metrics that truly indicate success.</p>

      <h3>Engagement Rate</h3>
      <p>Are people interacting with your content? Comments and shares are stronger indicators of engagement than passive likes.</p>

      <h3>Conversion Rate</h3>
      <p>How many social media users are actually visiting your site and taking action? Tracking this funnel is essential for calculating ROI.</p>

      <h3>Customer Sentiment</h3>
      <p>What are people saying about your brand? Monitoring sentiment helps you address issues before they escalate and build a positive brand reputation.</p>
    `,
        date: "Mar 5, 2024",
        readTime: "4 min read",
        category: "Social Media",
        author: "Jessica Williams"
    }
];
