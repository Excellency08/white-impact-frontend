(function () {
  "use strict";

  const page = document.body.dataset.page || "";
  const isHome = page === "home";

  // This is only a discreet discovery path; authentication remains required.
  if (!page.startsWith("admin")) {
    document.addEventListener("keydown", (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === "a"
      ) {
        event.preventDefault();
        window.location.href = "admin-login.html";
      }
    });
  }

  const workPages = new Set([
    "solutions",
    "education-access-opportunity",
    "ai-technology-next-generation",
    "career-pathways-future-readiness",
    "civic-engagement-digital-citizenship",
    "community-needs-research-action",
    "health-access-community-well-being",
    "think-tank-policy-innovation-lab",
    "program",
  ]);

  const involvementPages = new Set([
    "work-with-us",
    "partner-with-us",
    "donate",
  ]);

  const activeIf = (condition) => (condition ? " active" : "");
  const activePage = (...ids) => activeIf(ids.includes(page));
  const activeGroup = (group) => activeIf(group.has(page));

  const workLinks = [
    { href: "program.html?slug=education-access-opportunity", label: "Education Access & Opportunity", id: "education-access-opportunity" },
    { href: "program.html?slug=ai-technology-next-generation", label: "AI & Technology for the Next Generation", id: "ai-technology-next-generation" },
    { href: "program.html?slug=career-pathways-future-readiness", label: "Career Pathways & Future Readiness", id: "career-pathways-future-readiness" },
    { href: "program.html?slug=civic-engagement-digital-citizenship", label: "Civic Engagement & Digital Citizenship", id: "civic-engagement-digital-citizenship" },
    { href: "program.html?slug=community-needs-research-action", label: "Community Needs Research & Action", id: "community-needs-research-action" },
    { href: "program.html?slug=health-access-community-well-being", label: "Health Access & Community Well-being", id: "health-access-community-well-being" },
    { href: "program.html?slug=think-tank-policy-innovation-lab", label: "Think Tank & Policy Innovation Lab", id: "think-tank-policy-innovation-lab" },
  ];

  const aboutLinks = [
    { href: "our-story.html", label: "About Us", id: "our-story" },
    { href: "advisory-board.html", label: "Our Team", id: "advisory-board" },
    { href: "our-advisory.html", label: "Our Advisory", id: "our-advisory" },
  ];

  const involvementLinks = [
    { href: "work-with-us.html", label: "Get Involved", id: "work-with-us" },
    {
      href: "partner-with-us.html",
      label: "Partnerships",
    },
  ];

  function renderLinks(items, baseClass = "nav-link") {
    return items
      .map(
        (item) =>
          `<a href="${item.href}" class="${baseClass}${activePage(item.id)}">${item.label}</a>`,
      )
      .join("");
  }

  function injectStructuredData(data) {
    const existing = document.querySelector("script[data-structured-data]");
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.structuredData = "true";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  injectStructuredData(
    page === "home"
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "White Impact Development Initiative",
            url: window.location.origin || "",
            logo: `${window.location.origin || ""}/assets/images/logo.png`,
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "White Impact Development Initiative",
            url: window.location.origin || "",
          },
        ]
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: document.title,
          url: window.location.href,
        },
  );

  const headerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header" data-header>
        <div class="top-bar">
            <div class="container top-bar-inner">
                <a href="mailto:info@whiteimpact.org" class="top-link" data-site-email-link>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
                    <span data-site-email-text>info@whiteimpact.org</span>
                </a>
                <a href="tel:+2347065299613" class="top-link" data-site-phone-link>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <span data-site-phone-text>+234 706 529 9613</span>
                </a>
                                <div class="top-social" aria-label="Social media">
                                        <a href="https://linkedin.com/company/white-initiative-project" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg></a>
                                        <a href="https://www.facebook.com/share/18rQd6wgFj/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
                                        <a href="https://x.com/whiteimpactinitiative" aria-label="X" target="_blank" rel="noopener noreferrer">
                                            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6 L18 18" stroke-linecap="round"/><path d="M18 6 L6 18" stroke-linecap="round"/></svg>
                                        </a>
                                        <a href="https://www.youtube.com/@WhiteImpactDevelopment" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg></a>
                                        <a href="https://www.instagram.com/whiteimpact_ng/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".75" fill="currentColor" stroke="none"/></svg></a>
                                </div>
            </div>
        </div>
        <div class="container header-inner">
            <a class="brand" href="index.html" aria-label="White Impact Development Initiative home">
                <img class="brand-logo" src="assets/images/logo.png" alt="White Impact Development Initiative logo" />
                <span class="brand-text">
                    <span class="brand-name">White Impact Development Initiative</span>
                    <span class="brand-tagline" data-site-brand-tagline>Community-led change</span>
                </span>
            </a>
            <nav class="nav" aria-label="Primary navigation" data-nav>
                <a class="nav-link${activePage("home")}" href="index.html">Home</a>
                ${renderLinks(aboutLinks)}
                <a class="nav-link${activePage("solutions")}" href="solutions.html">Programmes</a>
                <a class="nav-link${activePage("news", "insights")}" href="news.html">News</a>
                <div class="nav-dropdown" data-dropdown>
                    <button class="nav-link nav-btn${activeGroup(involvementPages)}" type="button" data-dropdown-trigger aria-expanded="false">
                        Get Involved
                        <svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                    <div class="dropdown-panel">
                        ${renderLinks(involvementLinks)}
                    </div>
                </div>
                <!-- Support Us link removed from primary nav (Donate moved to header actions) -->

            </nav>
            <div class="header-actions">
                <a class="btn btn-primary" href="donate.html">Donate</a>
                <button class="burger" type="button" data-mobile-toggle aria-label="Open menu" aria-controls="mobile-navigation" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
        <nav class="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" data-mobile-nav hidden>
            <div class="mobile-nav-inner">
                <div class="mobile-nav-section">
                    <p class="mobile-nav-label">Main</p>
                    <a class="mobile-link${activePage("home")}" href="index.html">Home</a>
                    <a class="mobile-link${activePage("solutions")}" href="solutions.html">Programmes</a>
                    <a class="mobile-link mobile-link-sm${activePage("news", "insights")}" href="news.html">News</a>
                    <a class="mobile-link mobile-link-sm" href="index.html#contact">Contact</a>
                </div>
                <div class="mobile-nav-section">
                    <p class="mobile-nav-label">About</p>
                    ${renderLinks(aboutLinks, "mobile-link mobile-link-sm")}
                </div>
                <div class="mobile-nav-section">
                    <p class="mobile-nav-label">Get Involved</p>
                    ${renderLinks(involvementLinks, "mobile-link mobile-link-sm")}
                </div>
                <a class="btn btn-primary btn-block" href="donate.html">Donate Now</a>
            </div>
        </nav>
    </header>`;

  const footerHTML = `
    <footer class="site-footer">
        <div class="container footer-grid">
            <div class="footer-brand">
                <a class="brand brand-footer" href="index.html">
                    <span class="brand-icon" aria-hidden="true">WII</span>
                    <span class="brand-name">White Impact Development Initiative</span>
                </a>
                <p data-site-footer-note>
                  Community-led education, digital inclusion, advocacy, and humanitarian support across Nigeria.
                </p>
                <div class="footer-positioning">
                    <p class="footer-positioning-label">Empowering Communities • Unlocking Potentials • Driving Sustainable Growth.</p>
                    <p>A youth- and community-driven non-profit organisation working across education, technology, 
                    innovation, youth development, health, environmental sustainability, and community development.</p>
                </div>
            </div>
            <div class="footer-links">
                <div class="footer-col">
                    <p class="footer-title">Explore</p>
                    <a href="index.html">Home</a>
                    <a href="our-story.html">About Us</a>
                    <a href="solutions.html">Our Work</a>
                    <a href="news.html">News</a>
                    <a href="work-with-us.html">Get Involved</a>
                    <a href="donate.html">Donate</a>
                </div>
                <div class="footer-col">
                  <p class="footer-title">Our Work</p>
                  <a href="solutions.html">Programmes</a>
                  <a href="work-with-us.html">Get Involved</a>
                  <a href="donate.html">Donate</a>
                </div>
                <div class="footer-col">
                    <p class="footer-title">Connect</p>
                    <div class="footer-contact">
                        <a href="mailto:info@whiteimpact.org" class="footer-icon-link" data-site-email-link aria-label="Email">
                            <svg class="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/></svg>
                            <span data-site-email-text>info@whiteimpact.org</span>
                        </a>
                        <a href="tel:+2347065299613" class="footer-icon-link" data-site-phone-link aria-label="Call">
                            <svg class="footer-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            <span data-site-phone-text>+234 706 529 9613</span>
                        </a>
                    </div>
                    <p class="footer-social-title">Follow us</p>
                    <div class="footer-social" aria-label="Social media">
                        <a href="https://linkedin.com/company/white-initiative-project" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg></a>
                        <a href="https://www.facebook.com/share/18rQd6wgFj/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
                        <a href="https://x.com/whiteimpactinitiative" aria-label="X" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6 L18 18" stroke-linecap="round"/><path d="M18 6 L6 18" stroke-linecap="round"/></svg></a>
                        <a href="https://www.youtube.com/@WhiteImpactDevelopment" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg></a>
                        <a href="https://www.instagram.com/whiteimpact_ng/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".75" fill="currentColor" stroke="none"/></svg></a>
                    </div>
                </div>
                </div>
            </div>
        </div>
        <div class="container footer-bottom">
            <p>&copy; <span data-year></span> White Impact Development Initiative. All rights reserved.</p>
            <div class="footer-legal">
                <a href="privacy-policy.html">Privacy Policy</a>
                <a href="terms-of-use.html">Terms of Use</a>
            </div>
        </div>
    </footer>
    <button class="back-to-top" type="button" data-back-to-top aria-label="Back to top" hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>
    </button>
    <div class="toast" data-toast hidden role="status" aria-live="polite"></div>`;

  const headerSlot = document.querySelector("[data-site-header]");
  const footerSlot = document.querySelector("[data-site-footer]");

  if (headerSlot) headerSlot.innerHTML = headerHTML;
  if (footerSlot) footerSlot.innerHTML = footerHTML;
})();
