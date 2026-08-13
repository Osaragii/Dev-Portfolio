import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-eyebrow">Stack</div>
      <div className="section-title">What I work with.</div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.label}>
            <div className="skill-group-label">{group.label}</div>
            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
