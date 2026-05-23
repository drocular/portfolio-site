import { CaseStudyLayout } from './CaseStudyLayout';
import { Section } from './Section';
import { AnimatedSection } from './AnimatedSection';
import { InsightBlock } from './InsightBlock';
import { NarrativeBreak } from './NarrativeBreak';
import { EvidenceStrip } from './EvidenceStrip';
import { OutcomeGrid } from './OutcomeGrid';

export function CodeNativeDesignCaseStudy() {
  return (
    <CaseStudyLayout
      studyId="code-native-design"
      lede="Working from the same source of truth"
      title="Code Native Design"
      subtitle="Rethinking how designers and developers share a source of truth"
      tags={[
        { label: 'Design Systems' },
        { label: 'Developer Collaboration' },
        { label: 'AI Tools' },
        { label: 'Process Design' },
      ]}
    >
      {/* --- The Problem --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            For as long as most design teams have existed, the handoff has been broken in the same way.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            A designer finishes a component or a screen, hands it to a developer, and the developer translates it into code. The developer shows the designer their version. The designer returns it with notes. The developer makes adjustments. The designer returns more notes. Eventually, after several rounds of this, something ships that neither side is fully satisfied with — and the designer has no way of knowing whether what users actually interact with resembles what they originally designed.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The root cause isn't bad communication or bad developers. It's structural. Designers and developers are working from different sources of truth. Designers have idealized Figma files: precise, controlled, divorced from the constraints of production. Developers have the production codebase: real, messy, shaped by the compromises of actual implementation. Neither fully reflects what the other sees, and the gap between them is where quality goes to die.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 1 --- */}
      <InsightBlock
        showLayers
        label="The structural failure"
        insight="The gap between them is where quality goes to die."
        context="Our hypothesis was simple: what if designers worked from the same source of truth as developers? Not translating their vision into code, but working directly in it."
      />

      <NarrativeBreak variant="marker" marker="The decision" />

      {/* --- The Decision --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            Two things converged at the same time: AI coding tools had become genuinely usable by non-engineers, and our team had reached a point where the handoff friction was too costly to keep absorbing.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            We chose to pilot with VSCode and GitHub Copilot. Not because it's the ideal toolset for designers — it isn't. VSCode is a developer tool, built for developers, and we knew going in that the environment would feel foreign and overwhelming to designers who had never opened a terminal. But it was what we could access immediately, without waiting for other tools to clear internal security review. We had to move, so we used what we had.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            To give participants something real to work with, I built a dummy product interface using Material UI and seed tokens from our Style Dictionary pipeline. This gave designers a realistic codebase — one that actually reflected our design system — without the risk of touching production code.
          </p>
        </AnimatedSection>
      </Section>

      <NarrativeBreak variant="marker" marker="The pilot" />

      {/* --- The Pilot --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            Five designers were officially tracked in the pilot, with close to fifteen more following the onboarding flow and tasks independently. We selected participants who had a realistic path to accessing their actual product code after the pilot concluded. The group included one former developer who hadn't touched code in eight years, one designer who had already been experimenting with AI tools on their own, and three who were complete newcomers to the command line.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The onboarding was where most of the friction lived. Before designers could write a single line of code or prompt, they had to install Node, Git, and Homebrew, clone the repository, configure the Figma MCP server, and get comfortable enough with their environment to actually do something in it. For designers who had never opened a terminal, this wasn't a setup process — it was a foreign language.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The Figma MCP server was a particular sticking point. Configuration errors that would take a developer thirty seconds to diagnose could stop a designer cold for hours, with no mental model for what had gone wrong or how to fix it.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 2 --- */}
      <InsightBlock
        showSignal
        label="The unexpected blocker"
        insight='"What do I ask it?" turned out to be one of the most common questions I fielded.'
        context="I'd assumed the conversational interface would be the easy part. For me, using AI as a collaborative troubleshooting partner had become second nature. But designers who were uncomfortable with the technical environment were also uncomfortable directing an AI they didn't yet trust. The tools were new. The workflow was new. The instinct to use AI as a thinking partner was also new. I wrote a separate document on working with AI — how to frame problems, how to ask follow-up questions, how to treat the model as a collaborator rather than a search engine. It became one of the most-used pieces of the onboarding."
      />

      <NarrativeBreak variant="marker" marker="From docs to skill" />

      {/* --- The Evolution --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The original onboarding materials were Google Docs. Detailed, organized, and still not working.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The problem wasn't the content — it was the format. Asking a designer who had never used a terminal to read a document, follow a sequence of unfamiliar steps, and troubleshoot on their own was asking too much. Every friction point in the environment was amplified by the distance between the documentation and the tool.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The decision to convert the onboarding into an installable skill changed the dynamic. Instead of a document to read and interpret, designers got a conversational guide embedded directly in their AI environment. The skill walked them through setup, anticipated common failure points, and responded to what was actually happening rather than what we predicted would happen.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 3 --- */}
      <InsightBlock
        showBlueprint
        label="The secondary effect"
        insight="The skill didn't just improve the onboarding — it started building the trust in AI that we needed designers to have before the real work began."
        context="The shift had a secondary effect we hadn't fully anticipated: it forced designers to start using the AI to get set up. By the time they were ready to do design work, they had already had several successful interactions with the tool."
      />

      <EvidenceStrip
        items={[
          { value: '5', label: 'tracked participants' },
          { value: '~15', label: 'followed independently', emphasis: true },
          { value: '1', label: 'AI onboarding skill built' },
        ]}
      />

      {/* GALLERY — hidden until visuals are ready
      <Section variant="default">
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="aspect-video bg-[var(--surface-muted)] rounded-lg" />
            <div className="aspect-video bg-[var(--surface-muted)] rounded-lg" />
            <div className="aspect-video bg-[var(--surface-muted)] rounded-lg" />
            <div className="aspect-video bg-[var(--surface-muted)] rounded-lg" />
          </div>
        </AnimatedSection>
      </Section>
      */}

      <NarrativeBreak variant="marker" marker="Early results" />

      {/* --- Early Results --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The results so far are honest rather than triumphant.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            A handful of participants described something close to relief — a sense that they could finally move at a pace that matched how they thought about the work, without waiting for a developer to translate their intent into code. For them, the hypothesis held immediately.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            Others were more cautious. Not resistant, but not converted either. What they gained was less about speed and more about visibility — a better understanding of the tools and constraints that had always been "behind the curtain," which changed how they thought about their design decisions even when they weren't writing code.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 4 --- */}
      <InsightBlock
        showDetach
        label="Where the hypothesis is still being tested"
        insight="The technical barriers turned out to be the easier problem."
        context="The developers in our pilot have been enthusiastic partners — many prefer backend work and welcome designers taking more ownership of front end decisions. But outside the pilot, we've already heard from designers who hit a wall when asking for access to their product repositories. The cultural and organizational barriers are still in progress."
      />

      <NarrativeBreak variant="marker" marker="What we're building toward" />

      {/* --- What We're Building Toward --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            Code Native Design isn't a finished methodology. It's a tested hypothesis with honest early results and a clear direction forward.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The goal is a design organization where the gap between design intent and production reality isn't closed by better communication — it's closed by working from the same place. That's what Code Native means.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-12">
          <OutcomeGrid
            columns={2}
            variant="featured"
            items={[
              {
                title: 'Evolve the onboarding',
                description: 'Continue refining where designers get stuck and what actually moves them forward.',
              },
              {
                title: 'Refine the AI skill',
                description: 'Update the conversational guide based on real usage patterns and new failure points.',
              },
              {
                title: 'Move to real product code',
                description: 'Replace the dummy codebase as designers transition from the pilot into their actual team workflows.',
              },
              {
                title: 'Sharpen the AI guidance',
                description: 'Get more specific about what questions designers actually need to ask as patterns become clear.',
              },
            ]}
          />
        </AnimatedSection>
      </Section>

      {/* --- Role --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-tertiary)] text-sm italic">
            Role: Execution lead, onboarding architecture, environment setup, AI skill development, troubleshooting and participant support
          </p>
        </AnimatedSection>
      </Section>
    </CaseStudyLayout>
  );
}
