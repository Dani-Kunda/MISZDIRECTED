import React from "react";

const videos = [
  {
    title: "Latest Upload Title Goes Here",
    date: "3 days ago",
    duration: "14:22",
    embed: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    title: "Challenge Video Placeholder",
    date: "1 week ago",
    duration: "22:08",
  },
  {
    title: "Community Favorite Upload",
    date: "2 weeks ago",
    duration: "18:41",
  },
];

const products = [
  { name: "Signature Hoodie", price: "$49", tag: "Best Seller" },
  { name: "Channel Tee", price: "$28", tag: "New Drop" },
  { name: "Sticker Pack", price: "$12", tag: "Fan Pick" },
  { name: "Collector Poster", price: "$22", tag: "Limited" },
];

const sections = [
  { id: "home", label: "Index" },
  { id: "videos", label: "Videos" },
  { id: "products", label: "Products" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const stats = [
  { label: "Uploads", value: "128", sub: "Recent videos and shorts" },
  { label: "Subscribers", value: "250K", sub: "Editable stat block" },
  { label: "Sponsors", value: "06", sub: "Brand-ready callout" },
];

const aboutBlocks = [
  {
    title: "Channel Focus",
    text: "Gaming, commentary, challenge content, reactions, or variety uploads.",
  },
  {
    title: "Audience",
    text: "Describe the kind of community, demographic, or fanbase here.",
  },
  {
    title: "Content Style",
    text: "Fast-paced editing, bold humor, high-energy uploads, or polished reviews.",
  },
  {
    title: "Collabs & Sponsorships",
    text: "Add partnership details, business metrics, and contact points.",
  },
];

const socialLinks = [
  { symbol: "YT", label: "YouTube", href: "https://www.youtube.com/" },
  { symbol: "IG", label: "Instagram", href: "https://www.instagram.com/" },
  { symbol: "TW", label: "Twitch", href: "https://www.twitch.tv/" },
  { symbol: "X", label: "X / Twitter", href: "https://x.com/" },
];

function IconBadge({ children }) {
  return <span className="icon-badge">{children}</span>;
}

function ButtonLink({ href, variant = "dark", children }) {
  return (
    <a href={href} className={`btn-link btn-${variant}`}>
      {children}
    </a>
  );
}

function Panel({ className = "", children }) {
  return <div className={`panel ${className}`.trim()}>{children}</div>;
}

export default function MiszdirectedSite() {
  return (
    <div className="site-shell">
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          background: #000;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
        }
        a { text-decoration: none; color: inherit; }

        .site-shell {
          min-height: 100vh;
          background-image:
            radial-gradient(circle at 20% 20%, rgba(255,0,0,0.18), transparent 28%),
            radial-gradient(circle at 80% 10%, rgba(255,255,255,0.06), transparent 14%),
            linear-gradient(135deg, rgba(255,0,0,0.14) 0%, transparent 42%),
            linear-gradient(160deg, #000 0%, #050505 55%, #0a0a0a 100%);
          color: #fff;
        }

        .container {
          width: min(1200px, calc(100% - 32px));
          margin: 0 auto;
        }

        .header {
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: 1px solid rgba(220, 38, 38, 0.5);
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 14px 0;
        }

        .brand-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .brand-box {
          clip-path: polygon(0 0, 96% 0, 100% 100%, 4% 100%);
          background: #fff;
          color: #000;
          border: 2px solid #ff4d4d;
          padding: 10px 18px;
          font-weight: 900;
          font-size: 1.1rem;
          letter-spacing: 0.02em;
          box-shadow: 0 0 0 2px #ef4444;
        }

        .badge {
          display: inline-block;
          background: #dc2626;
          color: #fff;
          padding: 7px 12px;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }

        .nav {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .nav a,
        .btn-link {
          clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 18px;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.18em;
          transition: 0.2s ease;
          border: 1px solid rgba(255,255,255,0.15);
        }

        .nav a {
          background: #0a0a0a;
        }

        .nav a:hover,
        .btn-dark:hover {
          background: #dc2626;
          border-color: #ef4444;
          transform: translateY(-2px);
        }

        .btn-dark {
          background: #000;
          color: #fff;
          border: 1px solid #fff;
        }

        .btn-light {
          background: #fff;
          color: #000;
          border: 1px solid #000;
        }

        .btn-light:hover {
          background: #f4f4f5;
          transform: translateY(-2px);
        }

        .hero {
          position: relative;
          padding: 32px 0 80px;
        }

        .hero-grid,
        .contact-grid,
        .about-grid {
          display: grid;
          gap: 24px;
        }

        .hero-grid {
          grid-template-columns: 1.1fr 0.9fr;
          align-items: stretch;
        }

        .hero-main {
          position: relative;
          overflow: hidden;
          border: 2px solid #ef4444;
          background: #dc2626;
          clip-path: polygon(0 0, 100% 0, 100% 84%, 92% 100%, 0 100%);
          box-shadow: 0 0 60px rgba(239,68,68,0.25);
          min-height: 460px;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,0,0,0.06), rgba(0,0,0,0.55));
        }

        .hero-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 460px;
          padding: 28px;
        }

        .eyebrow-row,
        .meta-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.24em;
        }

        .dot {
          width: 4px;
          height: 4px;
          border-radius: 999px;
          background: currentColor;
        }

        .mini-tag {
          display: inline-block;
          background: #fff;
          color: #000;
          border: 1px solid #000;
          padding: 10px 14px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.28em;
          text-transform: uppercase;
        }

        .hero-title {
          margin: 0;
          max-width: 700px;
          font-size: clamp(3rem, 8vw, 5.8rem);
          line-height: 0.9;
          text-transform: uppercase;
          font-weight: 900;
          letter-spacing: -0.03em;
        }

        .hero-text,
        .panel-text,
        .body-text {
          color: rgba(255,255,255,0.86);
          line-height: 1.8;
          font-size: 15px;
        }

        .action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .side-stack,
        .video-side,
        .stats-grid,
        .products-grid,
        .social-grid,
        .about-cards {
          display: grid;
          gap: 20px;
        }

        .panel {
          background: rgba(10,10,10,0.92);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          overflow: hidden;
        }

        .panel-cut-left {
          clip-path: polygon(0 0, 96% 0, 100% 100%, 4% 100%);
        }

        .panel-cut-right {
          clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%);
        }

        .panel-pad {
          padding: 24px;
        }

        .brand-panel {
          position: relative;
          min-height: 260px;
          background: linear-gradient(145deg, rgba(255,0,0,0.32), rgba(0,0,0,0.78));
        }

        .halftone {
          position: absolute;
          inset: 0;
          opacity: 0.2;
          background-image: radial-gradient(#fff 1px, transparent 1px);
          background-size: 14px 14px;
        }

        .panel-title,
        .section-title,
        .card-title {
          margin: 0;
          text-transform: uppercase;
          font-weight: 900;
          line-height: 1;
        }

        .panel-title { font-size: 2rem; }
        .section-title { font-size: clamp(2.3rem, 5vw, 3.4rem); }
        .card-title { font-size: 1.35rem; line-height: 1.15; }

        .section {
          padding: 80px 0;
        }

        .section-dark {
          background: rgba(9,9,11,0.8);
          border-top: 1px solid rgba(220,38,38,0.4);
          border-bottom: 1px solid rgba(220,38,38,0.4);
          clip-path: polygon(0 8%, 100% 0, 100% 100%, 0 100%);
        }

        .section-red {
          background: #dc2626;
          border-top: 1px solid rgba(255,255,255,0.14);
          border-bottom: 1px solid rgba(255,255,255,0.14);
          clip-path: polygon(0 8%, 100% 0, 100% 100%, 0 100%);
        }

        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 18px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }

        .eyebrow {
          margin: 0 0 10px;
          color: #f87171;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.28em;
        }

        .video-grid {
          display: grid;
          gap: 24px;
          grid-template-columns: 1.3fr 0.7fr;
        }

        .video-frame {
          aspect-ratio: 16 / 9;
          background: #18181b;
        }

        .video-frame iframe {
          width: 100%;
          height: 100%;
          border: 0;
        }

        .thumb-placeholder,
        .product-image-placeholder {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          text-transform: uppercase;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.22em;
          color: #a1a1aa;
          background: #000;
          border: 1px solid rgba(239,68,68,0.35);
        }

        .thumb-placeholder {
          aspect-ratio: 16 / 9;
          margin-bottom: 16px;
        }

        .stats-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .products-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .product-card {
          transition: 0.2s ease;
        }

        .product-card:hover,
        .video-card:hover,
        .social-link:hover {
          transform: translateY(-4px);
        }

        .product-card:hover {
          box-shadow: 0 0 30px rgba(239,68,68,0.22);
        }

        .product-visual {
          position: relative;
          aspect-ratio: 1 / 1;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          background: linear-gradient(145deg, #0a0a0a, #191919);
          overflow: hidden;
        }

        .product-visual .halftone { opacity: 0.16; }

        .product-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #dc2626;
          border: 1px solid #000;
          padding: 6px 8px;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.22em;
        }

        .product-image-placeholder {
          position: absolute;
          inset: 50% auto auto 50%;
          transform: translate(-50%, -50%);
          padding: 14px 16px;
          width: 70%;
        }

        .price-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 14px;
        }

        .price {
          font-size: 1.2rem;
          font-weight: 900;
        }

        .about-grid {
          grid-template-columns: 0.9fr 1.1fr;
          align-items: start;
        }

        .about-cards {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .icon-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border: 1px solid rgba(255,255,255,0.2);
          background: #000;
          color: #fff;
          font-size: 10px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          flex: 0 0 auto;
        }

        .social-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          margin-top: 28px;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 18px;
          background: #09090b;
          border: 1px solid rgba(255,255,255,0.1);
          clip-path: polygon(0 0, 96% 0, 100% 100%, 4% 100%);
          transition: 0.2s ease;
        }

        .social-link:hover {
          background: #dc2626;
          border-color: #ef4444;
        }

        .social-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .contact-grid {
          grid-template-columns: 1fr 0.9fr;
        }

        .contact-stack { display: grid; gap: 16px; margin-top: 28px; }

        .footer {
          border-top: 1px solid rgba(220,38,38,0.4);
          background: #000;
          padding: 32px 0;
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
        }

        .footer-links {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #a1a1aa;
        }

        .footer-links a:hover { color: #f87171; }

        @media (max-width: 980px) {
          .hero-grid,
          .video-grid,
          .about-grid,
          .contact-grid,
          .products-grid,
          .social-grid,
          .about-cards,
          .stats-grid {
            grid-template-columns: 1fr 1fr;
          }

          .hero-grid,
          .video-grid,
          .about-grid,
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .products-grid,
          .social-grid,
          .about-cards,
          .stats-grid {
            grid-template-columns: 1fr 1fr;
          }

          .nav { display: none; }
        }

        @media (max-width: 640px) {
          .container { width: min(1200px, calc(100% - 20px)); }
          .hero-title { font-size: 2.8rem; }
          .products-grid,
          .social-grid,
          .about-cards,
          .stats-grid {
            grid-template-columns: 1fr;
          }
          .hero-content,
          .panel-pad {
            padding: 18px;
          }
        }
      `}</style>

      <header className="header">
        <div className="container header-inner">
          <div className="brand-wrap">
            <div className="brand-box">MISZDIRECTED</div>
            <span className="badge">Creator Site Concept</span>
          </div>

          <nav className="nav">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-main">
              <div className="hero-overlay" />
              <div className="hero-content">
                <div className="eyebrow-row">
                  <span>New Uploads</span>
                  <span className="dot" />
                  <span>Merch Drops</span>
                  <span className="dot" />
                  <span>Creator Brand Hub</span>
                </div>

                <div style={{ maxWidth: 720 }}>
                  <div className="mini-tag">Youtuber Homepage Concept</div>
                  <h1 className="hero-title">
                    Red. Bold. <br />
                    Loud. <br />
                    Unmissable.
                  </h1>
                  <p className="hero-text">
                    A high-energy creator website inspired by dramatic game UI styling. Built for a streamer,
                    commentator, gaming creator, or challenge channel that wants a polished brand presence.
                  </p>
                </div>

                <div className="action-row">
                  <ButtonLink href="#videos" variant="dark">▶ Watch Latest</ButtonLink>
                  <ButtonLink href="#products" variant="light">🛍 Shop Merch</ButtonLink>
                </div>
              </div>
            </div>

            <div className="side-stack">
              <Panel className="panel-cut-left brand-panel">
                <div className="halftone" />
                <div className="panel-pad" style={{ position: "relative", display: "flex", minHeight: 260, alignItems: "end" }}>
                  <div>
                    <p className="eyebrow" style={{ marginTop: 0, color: "#fca5a5" }}>Brand Panel</p>
                    <h2 className="panel-title">Your Logo / Creator Render / Hero Image</h2>
                    <p className="panel-text">Replace this panel with a creator image, logo composition, or promo banner.</p>
                  </div>
                </div>
              </Panel>

              <div className="stats-grid">
                {stats.map(({ label, value, sub }) => (
                  <Panel key={label} className="panel-cut-right">
                    <div className="panel-pad">
                      <div className="eyebrow" style={{ marginTop: 0 }}>{label}</div>
                      <div style={{ fontSize: "2rem", fontWeight: 900, textTransform: "uppercase" }}>{value}</div>
                      <div style={{ marginTop: 8, color: "#a1a1aa", fontSize: 13, lineHeight: 1.6 }}>{sub}</div>
                    </div>
                  </Panel>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="videos" className="section section-dark">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Most Recent Video</p>
                <h2 className="section-title">Featured Uploads</h2>
              </div>
              <ButtonLink href="https://www.youtube.com/" variant="dark">▶ Visit Channel</ButtonLink>
            </div>

            <div className="video-grid">
              <Panel>
                <div className="video-frame">
                  <iframe
                    src={videos[0].embed}
                    title={videos[0].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="panel-pad">
                  <div className="meta-row" style={{ color: "#f87171" }}>
                    <span>{videos[0].date}</span>
                    <span className="dot" />
                    <span>{videos[0].duration}</span>
                  </div>
                  <h3 className="card-title" style={{ marginTop: 12 }}>{videos[0].title}</h3>
                  <p className="body-text">
                    Put your newest YouTube video here. Swap the embed URL with your own upload and this becomes the homepage feature section.
                  </p>
                </div>
              </Panel>

              <div className="video-side">
                {videos.slice(1).map((video) => (
                  <Panel key={video.title} className="panel-cut-right video-card">
                    <div className="panel-pad">
                      <div className="thumb-placeholder">Thumbnail Placeholder</div>
                      <div className="eyebrow" style={{ marginTop: 0 }}>{video.date} • {video.duration}</div>
                      <h4 className="card-title">{video.title}</h4>
                      <p className="body-text">Add a real thumbnail, a direct YouTube video link, and a short description.</p>
                    </div>
                  </Panel>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Products Page Feel</p>
                <h2 className="section-title">Merchandise</h2>
              </div>
              <ButtonLink href="#contact" variant="light">↗ Launch Store CTA</ButtonLink>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <Panel key={product.name} className="product-card">
                  <div className="product-visual">
                    <div className="halftone" />
                    <div className="product-image-placeholder">Product Image Placeholder</div>
                    <div className="product-tag">{product.tag}</div>
                  </div>
                  <div className="panel-pad">
                    <h3 className="card-title">{product.name}</h3>
                    <p className="body-text">Add a merch description, size options, or drop notes here.</p>
                    <div className="price-row">
                      <span className="price">{product.price}</span>
                      <ButtonLink href="#contact" variant="dark">Buy Now</ButtonLink>
                    </div>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-red">
          <div className="container about-grid">
            <div>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,0.8)" }}>About Section</p>
              <h2 className="section-title">Who is Miszdirected?</h2>
              <p className="hero-text">
                Use this area for the creator story, channel niche, audience, upload style, milestones, and why people should watch. This is where the site becomes useful for sponsors and collaborations too.
              </p>
            </div>

            <div className="about-cards">
              {aboutBlocks.map(({ title, text }) => (
                <Panel key={title} className="panel-cut-left" style={{ background: "#000" }}>
                  <div className="panel-pad">
                    <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#f87171", marginBottom: 10 }}>
                      <IconBadge>★</IconBadge>
                      <span className="eyebrow" style={{ margin: 0 }}>Profile Block</span>
                    </div>
                    <h3 className="card-title">{title}</h3>
                    <p className="body-text">{text}</p>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact-grid">
            <Panel className="panel-cut-right">
              <div className="panel-pad">
                <p className="eyebrow">Social Media</p>
                <h2 className="section-title">Connect Everywhere</h2>
                <p className="body-text">
                  Add direct links to the YouTube channel, Instagram, Twitch, X, TikTok, Discord, Patreon, or any other platform you want fans and sponsors to reach from one place.
                </p>

                <div className="social-grid">
                  {socialLinks.map(({ symbol, label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" className="social-link">
                      <div className="social-left">
                        <IconBadge>{symbol}</IconBadge>
                        <span style={{ fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.16em", fontSize: 14 }}>{label}</span>
                      </div>
                      <span>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </Panel>

            <Panel className="panel-cut-left">
              <div className="panel-pad">
                <p className="eyebrow">Business Contact</p>
                <h3 className="section-title" style={{ fontSize: "2.4rem" }}>Work With The Channel</h3>
                <p className="body-text">
                  Add your business email, sponsorship one-liner, management contact, rate card link, or media kit CTA.
                </p>

                <div className="contact-stack">
                  <Panel className="panel-cut-right">
                    <div className="panel-pad">
                      <div className="eyebrow" style={{ marginTop: 0 }}>Email</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15 }}>
                        <IconBadge>@</IconBadge>
                        <span>business@yourchannel.com</span>
                      </div>
                    </div>
                  </Panel>

                  <Panel className="panel-cut-right">
                    <div className="panel-pad">
                      <div className="eyebrow" style={{ marginTop: 0 }}>Discord / Community</div>
                      <div style={{ color: "#d4d4d8", fontSize: 15 }}>Add community invite link here</div>
                    </div>
                  </Panel>

                  <Panel className="panel-cut-right">
                    <div className="panel-pad">
                      <div className="eyebrow" style={{ marginTop: 0 }}>Media Kit</div>
                      <div style={{ color: "#d4d4d8", fontSize: 15 }}>Link to your sponsorship deck or achievements page</div>
                    </div>
                  </Panel>
                </div>
              </div>
            </Panel>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div style={{ fontSize: "1.1rem", fontWeight: 900, textTransform: "uppercase" }}>MISZDIRECTED</div>
            <div style={{ marginTop: 6, color: "#71717a", textTransform: "uppercase", fontSize: 12, letterSpacing: "0.24em" }}>
              Persona-inspired creator website concept
            </div>
          </div>

          <div className="footer-links">
            <a href="#home">Index</a>
            <a href="#videos">Videos</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/*
VS CODE FIX
- This version removes all @/components imports.
- Paste this directly into src/App.jsx in a normal Vite React project.
- It does not require shadcn/ui or path aliases.

EDIT GUIDE
1) Replace MISZDIRECTED with the final channel name.
2) Replace the videos array with real YouTube data.
3) Replace the products array with real merch data.
4) Replace placeholder text with creator bio and contact info.
5) Replace socialLinks URLs with real profile links.
6) Later, I can split this into separate pages and add real image slots.
*/
