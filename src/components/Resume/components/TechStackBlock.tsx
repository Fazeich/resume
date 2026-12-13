import { Highlight, Section, SectionTitle, TechStack } from "../lib/styles";

export const TechStackBlock = () => {
  return (
    <Section>
      <SectionTitle>🧠 Tech Stack</SectionTitle>
      <TechStack>
        <div>
          <p>
            <Highlight>Frameworks:</Highlight> React, Next.js, React Native
          </p>
          <p>
            <Highlight>State management:</Highlight> Redux Toolkit, RTK Query,
            Effector, MobX
          </p>
          <p>
            <Highlight>Languages:</Highlight> TypeScript, JavaScript (ES6+),
            HTML, CSS
          </p>
          <p>
            <Highlight>Styling:</Highlight> Emotion, MUI, Ant Design, SCSS
          </p>
        </div>
        <div>
          <p>
            <Highlight>Tooling:</Highlight> Vite, Webpack, Git, Vitest,
            Playwright, Jest, Storybook, MSW
          </p>
          <p>
            <Highlight>Architecture:</Highlight> FSD, Design Systems, Module
            Federation, Clean Code
          </p>
          <p>
            <Highlight>Other:</Highlight> D3.js, Recharts, WebAuthn, i18next,
            Node.js, REST, OpenAPI, CI/CD, AI Workflows
          </p>
        </div>
      </TechStack>
    </Section>
  );
};
