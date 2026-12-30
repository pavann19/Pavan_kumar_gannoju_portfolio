"use client";

import { GraduationCap } from "lucide-react";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeader } from "./ui/SectionHeader";

const education = [
  {
    degree: "M.Sc. Research in Computer and Systems Engineering",
    school: "Technische Universität Ilmenau, Germany",
    status: "Admitted, starting April 2027",
  },
  {
    degree: "B.Tech in Computer Science and Engineering (AI/ML)",
    school: "Jawaharlal Nehru Technological University Hyderabad",
    status: "Graduated April 2026 · CGPA 8.01/10.0 (German grade 2.1)",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeader title="Education" />

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((item, index) => (
            <GlassCard key={item.degree} className="p-6 sm:p-8" delay={0.1 * (index + 1)}>
              <div className="p-3 w-fit bg-[#ffffff] rounded-xl border border-[#e2e8f0] mb-5">
                <GraduationCap className="w-6 h-6 text-[#2563eb]" />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-2">{item.degree}</h3>
              <p className="text-[#475569] mb-2">{item.school}</p>
              <p className="text-sm font-medium text-[#64748b]">{item.status}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
