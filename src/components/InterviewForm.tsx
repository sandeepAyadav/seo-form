'use client';

import { useState } from 'react';
import { handleFormSubmit } from '../actions/submitForm';

const seoQuestions = [
  { id: 1, text: "1. A client wants a set of old URLs removed from Google's index quickly. A junior team member adds Disallow: rules for those URLs in robots.txt. Two weeks later the pages are still showing in search results (with a 'no information available' snippet). What is the MOST likely explanation?", options: ["robots.txt changes take up to 90 days to process", "Blocking crawling prevents Google from seeing the pages, so it can't process a removal — the URLs stay indexed without a snippet", "The pages need to be blocked in both robots.txt and .htaccess", "Google ignores robots.txt for pages that already have backlinks"], type: "radio" },
  { id: 2, text: "2. Organic traffic to a large content site fell ~35% over 8 days, then stabilised at the new lower level. Rankings dropped across many informational pages but transactional pages held. GSC shows no manual action, no coverage errors, and crawl stats are normal. What is the MOST probable cause?", options: ["A broad core / helpful-content type algorithm update reassessing content quality", "A server misconfiguration blocking Googlebot", "A sudden loss of backlinks", "An accidental sitewide noindex"], type: "radio" },
  { id: 3, text: "3. You find that Googlebot is spending a large share of crawl requests on faceted-navigation URLs (?color=, ?size=, ?sort=) that produce near-duplicate pages. The site has ~2M crawlable URLs but only ~40k that matter. What is the BEST primary intervention?", options: ["Add rel=canonical on every facet pointing to the base category, and nothing else", "noindex all facet URLs", "Block the low-value parameter patterns from crawling (robots.txt / parameter handling) while keeping genuinely useful facets indexable, and improve internal linking to priority URLs", "Submit an XML sitemap with only the 40k URLs"], type: "radio" },
  { id: 4, text: "4. A page has rel=\"canonical\" pointing to itself, but Google's 'Inspect URL' shows Google-selected canonical is a different URL. Which is the LEAST likely reason Google overrode your declared canonical?", options: ["The declared canonical is noindex", "Strong internal/external links point to the other URL and content is near-identical", "The other URL is served over HTTPS while yours is HTTP", "Your XML sitemap lists the other URL as the canonical"], type: "radio" },
  { id: 5, text: "5. An international site targets the US, UK, and Australia with near-identical English content. Rankings show the wrong country's page appearing in each market. The hreflang tags are present. What should you check FIRST?", options: ["Whether return tags are reciprocal and the language-region codes are valid (e.g., en-GB, en-AU, plus an x-default)", "Whether each page has unique meta descriptions", "Whether the domains use ccTLDs", "Whether the content is translated"], type: "radio" },
  { id: 6, text: "6. A React SPA renders main content client-side. GSC 'Inspect URL' → rendered HTML shows the content present, but the pages rank poorly for terms clearly in that content. What is the MOST useful next diagnostic step?", options: ["Assume JS rendering is fine and focus on backlinks", "Compare the raw (pre-render) HTML vs rendered HTML, check render timing/blocked resources, and test whether critical content/links depend on user interaction", "Switch the whole site to AMP", "Add more keywords to the meta keywords tag"], type: "radio" },
  { id: 7, text: "7. In Google Search Console, one page shows impressions up 300%, clicks down 40%, average position moved from 6.2 to 8.5 over a month. What does this pattern most strongly suggest?", options: ["The page is being penalised", "The page now surfaces for many more (often less relevant / lower-position) queries while losing prominence on its core terms", "CTR manipulation by competitors", "A tracking error in GSC"], type: "radio" },
  { id: 8, text: "8. Two pages on your site both rank on page 1 for the same head term, flip-flopping positions week to week, and neither ranks as well as a single consolidated page might. This is classic:", options: ["Cloaking", "Keyword cannibalisation", "Index bloat", "A crawl-budget issue"], type: "radio" },
  { id: 9, text: "9. You need to consolidate the two pages in Q8. The weaker page has valuable backlinks; the stronger page has better content and conversions. What is the BEST approach?", options: ["noindex the weaker page", "301-redirect the weaker page to the stronger one and merge any unique content, so link equity and relevance consolidate", "Add a canonical from the stronger page to the weaker one", "Delete the weaker page (404)"], type: "radio" },
  { id: 10, text: "10. A migration moved a site to a new domain. 301s were set up 1:1. Six weeks later, traffic is still down ~50%. Which is the MOST likely oversight to investigate?", options: ["The new domain is too short", "Redirect chains/loops, non-1:1 mappings for high-value URLs, internal links still pointing to old URLs, and old URLs left in the sitemap", "The DNS TTL was set too high", "The favicon wasn't updated"], type: "radio" },
  { id: 11, text: "11. Which HTTP response is the correct choice for a product page that is permanently discontinued with no replacement, where you want it removed from the index and you don't want to pass users anywhere specific?", options: ["302", "301 to the homepage", "410 (Gone) — or a 404 — signalling the resource is permanently removed", "200 with a 'product unavailable' message and index,follow"], type: "radio" },
  { id: 12, text: "12. Your structured data (Product schema) is valid and eligible, but rich results (price, ratings) aren't appearing in the SERP. Which is the LEAST plausible cause?", options: ["Google chooses not to display rich results even when eligible", "The marked-up content isn't visible to users on the page", "A recent quality/spam issue with review markup on the site", "The schema uses JSON-LD instead of microdata"], type: "radio" },
  { id: 13, text: "13. A backlink audit shows a spike of 4,000 new links in one week — mostly forum profiles and spun-content sites with exact-match commercial anchor text pointing to one money page, which then dropped in rankings. Best response?", options: ["Immediately disavow the whole domains involved and monitor; investigate whether this is negative SEO or a past bad campaign before broad action", "Buy more high-quality links to dilute them", "Ignore it — Google ignores bad links automatically, always", "Change the money page's URL"], type: "radio" },
  { id: 14, text: "14. When is a disavow file genuinely warranted (per Google's own guidance)?", options: ["For any link from a site with low Domain Authority", "Primarily when there's a manual action for unnatural links, or a clear pattern of paid/manipulative links you can't get removed", "For every nofollow link", "Monthly, as routine hygiene"], type: "radio" },
  { id: 15, text: "15. A page targeting 'how to fix a leaking tap' ranks #3 but has a high bounce and very low dwell time, while position #1 is a step-by-step video-and-checklist page. Your page is a 2,500-word history-of-plumbing essay. The core issue is:", options: ["Word count is too high", "Search-intent mismatch — the query is instructional/how-to, your content doesn't serve that intent", "Page speed", "Missing schema"], type: "radio" },
  { id: 16, text: "16. Core Web Vitals report shows LCP is 'good' in lab tests (Lighthouse) but 'poor' in the Chrome UX Report (field data). What's the MOST likely reason?", options: ["Lighthouse is inaccurate and can be ignored", "Field data reflects real users on varied devices/networks and includes conditions your lab test doesn't reproduce (slow connections, cache states, real interactions)", "CrUX only measures bots", "LCP can't be measured in the field"], type: "radio" },
  { id: 17, text: "17. For a YMYL (Your Money or Your Life) medical-advice site that lost visibility in a core update, which lever is likely to matter MOST over time?", options: ["Increasing keyword density", "Demonstrable experience, expertise, authoritativeness and trust — author credentials, sourcing, accuracy, reputation signals", "Adding an exit-intent popup", "Faster hosting alone"], type: "radio" },
  { id: 18, text: "18. You want to preserve crawl budget on a huge e-commerce site. Which action is genuinely counterproductive to that goal?", options: ["Fixing long redirect chains", "Removing large numbers of soft-404 / thin URLs", "Adding noindex to low-value pages and also blocking them in robots.txt at the same time", "Consolidating duplicate parameter URLs"], type: "radio" },
  { id: 19, text: "19. A category page is noindex,follow. Over several months, Google increasingly treats it as:", options: ["index,follow", "Effectively noindex,nofollow — long-term, Google tends to stop following links from a persistently noindexed page", "A canonical target", "A 404"], type: "radio" },
  { id: 20, text: "20. GA4 shows 'Organic Search' sessions 20% lower than the clicks reported in GSC for the same period. Which explanation is MOST reasonable?", options: ["One of the tools is broken and the data is worthless", "They measure different things (GSC = clicks on the SERP; GA4 = sessions after consent, with bot filtering, sampling, redirects, and users who bounce before the tag fires) — some discrepancy is expected", "Someone is stealing traffic", "GSC double-counts every click"], type: "radio" },
  { id: 21, text: "21. You're deciding where to invest for a query that consistently shows a Featured Snippet, People Also Ask, and a video carousel above the classic blue links. The BEST-informed strategy is to:", options: ["Ignore SERP features and just target the #1 blue-link position", "Analyse which features you can realistically win (concise definitional answer for the snippet, structured Q&A for PAA, video asset for the carousel) and structure content to earn them", "Buy ads only", "Add more internal links"], type: "radio" },
  { id: 22, text: "22. A multi-location service business ranks well organically but poorly in the local map pack. The single biggest lever is usually:", options: ["More blog posts", "A well-optimised, verified Google Business Profile with accurate categories, consistent NAP, and genuine reviews/proximity relevance", "Faster desktop page speed", "More exact-match keywords in the footer"], type: "radio" },
  { id: 23, text: "23. After launching a large volume of AI-generated articles, a site initially gained traffic, then lost more than it gained in the next core update. The most defensible read of Google's stance is:", options: ["All AI-generated content is banned and always penalised", "Google rewards helpful, people-first content regardless of how it's produced, and tends to devalue scaled, low-value content that mainly exists to rank", "AI content ranks better than human content", "Only content with a byline photo can rank"], type: "radio" },
  { id: 24, text: "24. You inherit a site where the previous SEO 'improved' internal linking by adding a 300-link footer with exact-match anchors to every page. Rankings are flat-to-down. What's the soundest interpretation?", options: ["More internal links always help; add more", "Sitewide boilerplate links with repetitive exact-match anchors add little value, can dilute link signals, and may look manipulative — contextual, relevant links matter more", "Footer links are invisible to Google", "The anchors should be even more exact-match"], type: "radio" },
  { id: 25, text: "25. Your manager assigns you a task with a deadline of tomorrow, but you don't know how to complete it. What should you do?", options: ["A. Ignore the task and hope someone else completes it.", "B. Inform your manager immediately, seek guidance, and start working on it.", "C. Wait until the deadline and then explain you couldn't do it.", "D. Ask a colleague to do the entire task for you."], type: "radio" },
  { id: 26, text: "26. Which of the following demonstrates professionalism in the workplace?", options: ["A. Leaving the office without informing your manager.", "B. Completing assigned work on time and communicating proactively.", "C. Frequently arriving late without notice.", "D. Ignoring feedback from your reporting manager."], type: "radio" },
  { id: 27, text: "27. A teammate is struggling to complete an important project before the deadline. What is the best approach?", options: ["A. Ignore the situation because it's not your responsibility.", "B. Offer reasonable help after completing your own responsibilities and inform the team if needed.", "C. Criticize the teammate in front of others.", "D. Tell the manager the teammate is incapable without trying to help."], type: "radio" },
  { id: 28, text: "28. Conduct a detailed technical SEO audit of https://dgtlmart.com, create 5 quality backlinks using 5 different off-page SEO activities, and identify 20 relevant SEO keywords for the website. Prepare a report with your findings and recommendations, and email the completed assignment to hr@dgtlmart.com.", options: [], type: "text" }
];

export default function InterviewForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm border-t-[10px] border-[#673ab7] p-8 text-center space-y-4 text-gray-900 mt-8">
        <h1 className="text-3xl font-normal">DGTLmart Interview - Onsite</h1>
        <p className="text-base text-gray-700 font-medium">Form submitted successfully! ✅</p>
        <p className="text-sm text-gray-500">Your details and total assessment answers have been recorded.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 text-gray-900">
      <div className="bg-white rounded-lg shadow-sm border-t-[10px] border-[#673ab7] p-6">
        <h1 className="text-3xl font-normal mb-2">DGTLmart Interview - Onsite</h1>
        <p className="text-sm text-gray-700">{step === 1 ? "Kindly Provide below details" : "Technical SEO Skill & Workplace Evaluation round"}</p>
        <div className="border-t border-gray-200 mt-4 pt-3 text-xs text-red-600">* Indicates required question</div>
      </div>

      <form 
        action={async (formData) => {
          setError(null);
          setLoading(true);
          const res = await handleFormSubmit(formData);
          if (res?.success) {
            setSubmitted(true);
          } else if (res?.error) {
            setError(res.error);
            setLoading(false);
          }
        }} 
        className="space-y-4"
      >
        {/* STEP 1: Details */}
        <div className={step === 1 ? "space-y-4" : "hidden"}>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Name <span className="text-red-600">*</span></label>
            <input type="text" name="name" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Email <span className="text-red-600">*</span></label>
            <input type="email" name="email" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Phone <span className="text-red-600">*</span></label>
            <input type="tel" name="phone" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Date <span className="text-red-600">*</span></label>
            <input type="date" name="interviewDate" required={step === 1} className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm text-gray-700 bg-transparent"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-1">Upload Resume <span className="text-red-600">*</span></label>
            <p className="text-xs text-gray-500 mb-4">Upload 1 supported file: PDF. Max 10 MB.</p>
            <input type="file" name="resume" accept=".pdf" required={step === 1} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-purple-50 file:text-[#673ab7] hover:file:bg-purple-100 cursor-pointer"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Address <span className="text-red-600">*</span></label>
            <input type="text" name="address" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Job Profile <span className="text-red-600">*</span></label>
            <input type="text" name="jobProfile" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Experience <span className="text-red-600">*</span></label>
            <input type="text" name="experience" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <label className="block text-base font-medium mb-4">Expertise <span className="text-red-600">*</span></label>
            <input type="text" name="expertise" required={step === 1} placeholder="Your answer" className="w-full md:w-1/2 border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm"/>
          </div>

          <div className="flex pt-2">
            <button type="button" onClick={() => setStep(2)} className="bg-[#673ab7] hover:bg-[#5e35b1] text-white font-medium px-6 py-2 rounded text-sm shadow-sm">
              Next
            </button>
          </div>
        </div>

        {/* STEP 2: The Questions System */}
        <div className={step === 2 ? "space-y-4" : "hidden"}>
          {seoQuestions.map((q) => (
            <div key={q.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <label className="block text-base font-medium mb-4">{q.text} <span className="text-red-600">*</span></label>
              
              {q.type === "radio" ? (
                <div className="space-y-3">
                  {q.options.map((opt) => (
                    <label key={opt} className="flex items-start space-x-3 cursor-pointer text-sm text-gray-800 p-1 rounded hover:bg-gray-50 group">
                      <div className="relative flex items-center justify-center mt-0.5 min-w-[20px]">
                        <input 
                          type="radio" 
                          name={`q${q.id}`} 
                          value={opt} 
                          required={step === 2} 
                          className="peer appearance-none w-5 h-5 border-2 border-gray-400 rounded-full bg-white checked:border-[#673ab7] transition-all cursor-pointer outline-none"
                        />
                        <div className="absolute w-2.5 h-2.5 bg-[#673ab7] rounded-full scale-0 peer-checked:scale-100 transition-transform pointer-events-none" />
                      </div>
                      <span className="leading-tight pt-0.5 text-gray-700 font-normal group-hover:text-black">{opt}</span>
                    </label>
                  ))}
                </div>
              ) : (
                // Text Area Input Block specifically for Question 28
                <div>
                  <textarea 
                    name={`q${q.id}`}
                    required={step === 2}
                    placeholder="Type the confirmation status or paste report links here..." 
                    className="w-full border-b border-gray-300 focus:border-[#673ab7] outline-none py-2 text-sm text-gray-700 bg-transparent min-h-[80px] resize-y"
                  />
                </div>
              )}
            </div>
          ))}

          {error && <p className="text-red-600 text-sm px-2 font-medium">{error}</p>}

          <div className="flex space-x-4 pt-2">
            <button type="button" onClick={() => setStep(1)} className="bg-white border border-gray-300 text-gray-700 font-medium px-6 py-2 rounded text-sm hover:bg-gray-50 transition-colors shadow-sm">
              Back
            </button>
            <button type="submit" disabled={loading} className="bg-[#673ab7] hover:bg-[#5e35b1] text-white font-medium px-6 py-2 rounded text-sm shadow-sm disabled:bg-purple-300">
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}