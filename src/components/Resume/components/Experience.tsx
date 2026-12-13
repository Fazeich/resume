import {
  ExperienceItem,
  Highlight,
  JobMeta,
  JobTitle,
  List,
  Section,
  SectionTitle,
} from "../lib/styles";

export const Experience = () => {
  return (
    <Section>
      <SectionTitle>💼 Experience</SectionTitle>
      <ExperienceItem>
        <JobTitle>Unipay — Senior Frontend Engineer</JobTitle>
        <JobMeta>📍 Remote | Aug 2025 – Present</JobMeta>
        <JobMeta>
          Fintech • Multi-portal banking, lending & personal finance ecosystem
          (client, admin, partner, support)
        </JobMeta>
        <List>
          <li>
            Architected and evolved a{" "}
            <Highlight>4-portal fintech ecosystem</Highlight> using FSD, Vite,
            and strict TypeScript — built the admin portal from scratch and
            split out the standalone support portal.
          </li>
          <li>
            Created and maintained an internal{" "}
            <Highlight>40+ component UI library</Highlight> (Storybook, Vitest
            browser tests, a11y checks, dark/light themes) published to a
            private registry and adopted across all portals.
          </li>
          <li>
            Delivered core product modules: a{" "}
            <Highlight>Personal Finance (PFM) dashboard</Highlight> with
            cash-flow forecasting and D3/Recharts analytics, Regula ID scanning,
            real-time Centrifugo chat, and{" "}
            <Highlight>3FA / WebAuthn</Highlight> biometrics.
          </li>
          <li>
            Cut initial JS bundle by <Highlight>25%</Highlight> (1.79 MB →
            1.35 MB), split an 8 MB geo dataset into on-demand country chunks,
            and reduced hero media size by <Highlight>85%</Highlight> (WebP +
            lazy loading).
          </li>
          <li>
            Established <Highlight>Playwright E2E</Highlight> coverage across 12
            business-process schemes (93 steps), Vitest/MSW test suites,
            Woodpecker CI quality gates, and cross-repo security standards.
          </li>
          <li>
            Built <Highlight>multi-repo AI agent workflows</Highlight> (Claude
            Code / Codex) with isolated git worktrees, automated code & security
            reviews, and auto-generated agent docs across 6 repositories.
          </li>
        </List>
        <p>
          <Highlight>🛠 Tech:</Highlight> React 19, TypeScript, Redux Toolkit,
          RTK Query, Vite, Emotion, D3.js, Recharts, Storybook, Vitest,
          Playwright, WebAuthn, i18next
        </p>
      </ExperienceItem>
      <ExperienceItem>
        <JobTitle>Sber — Middle+ Frontend Engineer</JobTitle>
        <JobMeta>📍 Moscow | Feb 2024 – Aug 2025</JobMeta>
        <JobMeta>
          Fintech • High-load React app for customer complaints processing
        </JobMeta>
        <List>
          <li>
            Led complete redesign and refactoring of frontend architecture —{" "}
            <Highlight>doubled feature delivery speed</Highlight>.
          </li>
          <li>
            Initiated release strategy and QA policies, reducing production bugs
            to <Highlight>nearly zero</Highlight>.
          </li>
          <li>
            Built internal libraries for DX tools and tests, enabling dev
            onboarding in <Highlight>~1 week</Highlight>.
          </li>
          <li>
            Drove UX transformation, reducing friction and lowering complaint
            rate.
          </li>
          <li>
            Unified standards across frontend teams, increasing collaboration
            efficiency.
          </li>
        </List>
        <p>
          <Highlight>🛠 Tech:</Highlight> React, TypeScript, MobX, Vite, Module
          Federation, MUI, Emotion
        </p>
      </ExperienceItem>
      <ExperienceItem>
        <JobTitle>Digital League — Junior → Middle Frontend Engineer</JobTitle>
        <JobMeta>📍 Moscow | Jan 2022 – Feb 2024</JobMeta>
        <JobMeta>Edtech • Employee onboarding and training platform</JobMeta>
        <List>
          <li>
            Shipped urgent fixes that saved contracts and unlocked extra
            funding.
          </li>
          <li>
            Mentored junior devs and built guidebooks + dev onboarding flows.
          </li>
          <li>
            Increased app speed by <Highlight>30%</Highlight> through smart
            refactoring.
          </li>
          <li>Introduced dark mode + mobile UX, boosting engagement.</li>
          <li>Developed reusable UI modules adopted across teams.</li>
        </List>
        <p>
          <Highlight>🛠 Tech:</Highlight> React, TypeScript, Effector, Next.js,
          Webpack, Ant Design
        </p>
      </ExperienceItem>
    </Section>
  );
};
