import { stats } from "@/lib/data";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-inner">
        <div>
          <div className="hero-tag fade-up fade-up-1">Available for work</div>
          <h1 className="fade-up fade-up-2">
            I build things<br />for <em>the web.</em>
          </h1>
          <p className="hero-desc fade-up fade-up-3">
            Full stack developer and final year CS student based in Mumbai.
            I ship fast, write clean code, and build products that actually
            work — from AI tools to reservation systems.
          </p>
          <div className="hero-actions fade-up fade-up-4">
            <a href="#projects" className="btn-primary">
              See my work →
            </a>
            <a href="mailto:dev.dalai2609@gmail.com" className="btn-secondary">
              Get in touch
            </a>
          </div>
        </div>

        <div className="hero-right fade-up fade-up-3">
          {stats.map((stat) => (
            <div className="hero-stat-card" key={stat.label}>
              <div>
                <div className="hero-stat-label">{stat.label}</div>
                <div className="hero-stat-value">{stat.value}</div>
              </div>
              <div className="hero-stat-icon">{stat.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
