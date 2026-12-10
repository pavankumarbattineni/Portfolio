import type { CSSProperties } from "react";
import { Bot, Library, Server, ShieldCheck, type LucideIcon } from "lucide-react";

import { skillGroups } from "@/content/profile";
import { InView } from "./in-view";
import { skillIcons } from "./skill-icons";
import { Container, SectionHeading, cx } from "./ui";

/**
 * Per group, in content order: its icon and how many tiles it sets per row,
 * chosen so no row is left part empty.
 */
const LAYOUT: { icon: LucideIcon; tiles: string; featured?: boolean }[] = [
  { icon: Bot, tiles: "sm:grid-cols-4", featured: true },
  { icon: Library, tiles: "sm:grid-cols-3" },
  { icon: Server, tiles: "sm:grid-cols-4" },
  { icon: ShieldCheck, tiles: "sm:grid-cols-3" },
];

/**
 * Skills as one card per group: what the group is for on the left, its tiles
 * on the right. The core group (agents and LLMs) is navy, in the hero's
 * colours; the others follow on mist.
 */
export function Skills() {
  return (
    <section aria-labelledby="skills-title" id="skills" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="skills-title"
          title="Skills"
          lead="Agentic AI first, on a backend built to run it in production."
        />

        <InView as="ul" amount={0.15} className="mt-12 grid gap-4 sm:mt-16">
          {skillGroups.map((group, i) => {
            const { icon: Icon, tiles, featured } = LAYOUT[i] ?? { icon: Server, tiles: "sm:grid-cols-4" };
            // An odd group leads with a double tile, which fills its last row.
            const odd = group.skills.length % 2 === 1;
            return (
              <li
                key={group.title}
                data-spotlight
                style={{ "--i": i } as CSSProperties}
                className={cx(
                  "reveal relative grid gap-6 overflow-hidden rounded-3xl p-5 sm:p-7 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)] lg:gap-8",
                  featured ? "on-hero bg-hero text-hero-ink" : "bg-mist",
                )}
              >
                {featured && (
                  /* The hero's warm core light, so the core card reads as part of it. */
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(224_138_98/0.20),transparent_65%),radial-gradient(50%_60%_at_0%_100%,rgb(143_173_230/0.08),transparent_70%)]"
                  />
                )}
                <div className="relative flex items-start gap-4 lg:flex-col">
                  <span
                    aria-hidden="true"
                    className={cx(
                      "grid size-11 shrink-0 place-items-center rounded-xl",
                      featured ? "bg-hero-accent text-hero" : "bg-paper text-accent ring-1 ring-line",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-xl leading-snug font-semibold tracking-tight">{group.title}</h3>
                    <p className={cx("mt-1 text-[15px] text-pretty", featured ? "text-hero-muted" : "text-slate")}>
                      {group.blurb}
                    </p>
                  </div>
                </div>

                <ul aria-label={group.title} className={cx("relative grid auto-rows-fr grid-cols-2 gap-2.5", tiles)}>
                  {group.skills.map((skill, n) => {
                    const SkillIcon = skillIcons[skill.icon];
                    return (
                      <li
                        key={skill.name}
                        className={cx(
                          "flex min-h-24 flex-col justify-between gap-3 rounded-2xl border p-3.5 text-[15px] leading-tight font-medium",
                          odd && n === 0 && "col-span-2",
                          featured ? "border-hero-line bg-white/[0.06] text-hero-ink" : "border-line bg-paper text-ink",
                        )}
                      >
                        <SkillIcon className={cx("size-6 shrink-0", featured ? "text-hero-accent" : "text-accent")} />
                        {skill.name}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </InView>
      </Container>
    </section>
  );
}
