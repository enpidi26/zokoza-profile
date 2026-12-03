/* eslint-disable @next/next/no-img-element */

const columns = [
  { title: "studio", links: [
    { label: "work", href: "#work" },
    { label: "approach", href: "#dream" },
    { label: "engagements", href: "#pr" },
    { label: "proof", href: "#trust" },
  ] },
  { title: "capabilities", links: [
    { label: "web apps", href: "#work" },
    { label: "ai agents", href: "#work" },
    { label: "rag systems", href: "#work" },
    { label: "internal tools", href: "#work" },
  ] },
  { title: "contact", links: [
    { label: "hello@zokoza.com", href: "mailto:hello@zokoza.com" },
    { label: "start a project", href: "mailto:hello@zokoza.com?subject=Start%20a%20project" },
    { label: "see our work", href: "#work" },
    { label: "pricing", href: "#pr" },
  ] },
];

export default function SiteFooter() {
  return (
    <footer className="footer sec-dim" style={{ top: 7239 }} id="footer">
      <div className="footer-links">
        {columns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h2 className="footer-head">{column.title}</h2>
            {column.links.map((link) => (
              <a className="footer-link" key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
        <div className="footer-col">
          <h2 className="footer-head">what we do</h2>
          <p className="footer-disc">web apps, ai agents, and rag systems — from first sketch to production.</p>
        </div>
      </div>
      <div className="footer-mark" aria-hidden="true">
        <img src="/assets/footer-zokoza-blocks.png" alt="" />
      </div>
      <p className="footer-copy">© Zokoza 2026</p>
    </footer>
  );
}
