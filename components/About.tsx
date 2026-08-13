import { aboutDetails } from "@/lib/data";

export default function About() {
  return (
    <section id="about">
      <div className="section-eyebrow">About</div>
      <div className="section-title">A little about me.</div>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I&apos;m <strong>Devashish Dalai</strong>, a final year Computer
            Science student at Gandhi Engineering College, Mumbai. I build
            full stack web apps and AI-powered tools that solve real
            problems.
          </p>
          <p>
            I don&apos;t just follow tutorials — I ship products. Everything
            in my portfolio is <strong>live, deployed, and functional</strong>.
            I&apos;m fast, I pick up new technologies quickly, and I care
            deeply about the quality of what I build.
          </p>
          <p>
            Currently open to{" "}
            <strong>freelance projects, internships, and full-time roles</strong>.
            If you have something you need built — let&apos;s talk.
          </p>
        </div>
        <div className="about-details">
          {aboutDetails.map((detail) => (
            <div className="detail-row" key={detail.label}>
              <div className="detail-icon">{detail.icon}</div>
              <div>
                <div className="detail-label">{detail.label}</div>
                <div className="detail-value">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.external ? "_blank" : undefined}
                      rel={detail.external ? "noopener noreferrer" : undefined}
                    >
                      {detail.value}
                    </a>
                  ) : (
                    detail.value
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
