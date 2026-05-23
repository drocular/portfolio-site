import { CaseStudyLayout } from './CaseStudyLayout';
import { Section } from './Section';
import { AnimatedSection } from './AnimatedSection';
import { InsightBlock } from './InsightBlock';
import { NarrativeBreak } from './NarrativeBreak';
import { EvidenceStrip } from './EvidenceStrip';
import { OutcomeGrid } from './OutcomeGrid';

export function ProductContextLayerCaseStudy() {
  return (
    <CaseStudyLayout
      studyId="product-context-layer"
      lede="A knowledge base that travels with the product"
      title="Product Context Layer"
      subtitle="A governance model built for the reader that actually pays attention"
      tags={[
        { label: 'Design Operations' },
        { label: 'AI Tools' },
        { label: 'Knowledge Management' },
        { label: 'Governance' },
      ]}
    >
      {/* --- The Problem --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            Every design organization has the same knowledge problem.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            There is a version of a product that lives in documents — PRDs, Confluence pages, onboarding guides, old slide decks. There is a version that lives in people's heads — the decisions that got made, the things that were tried and failed, the quirks that everyone who's worked on it knows and nobody has written down. And there is the version that lives in production code: what the product actually does, for actual users, right now.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            These three versions are rarely the same. The gap between them is where new designers waste their first three months, where AI-generated recommendations go confidently wrong, and where design intent quietly diverges from what users actually experience.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            Our organization was also facing a more immediate pressure: a shift toward a studio and agency staffing model, where designers might have three sprints to understand a product — not three months. The accepted standard for getting up to speed was being compressed by an order of magnitude. We needed a way to make product knowledge portable, fast, and reliable.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 1 --- */}
      <InsightBlock
        showLayers
        label="The same knowledge problem, everywhere"
        insight="Before any of that can work, the product needs a reliable place for its context to live."
        context="That question — what it would look like to design closer to the code, in a less detached tool — kept leading back to the same place. The problem wasn't tooling. It was that product knowledge had nowhere reliable to land."
      />

      <NarrativeBreak variant="marker" marker="The idea" />

      {/* --- The Idea --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The Product Context Layer is a folder of structured markdown files that lives inside the product repository, alongside the code.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            It answers the questions a new designer — or an AI assistant — would need to ask to understand a product: what it does, who uses it, what the important workflows are, what decisions shaped it, what problems are known, what the constraints are, and where the visual record lives. Not a wiki. Not a Confluence page. Not a separate tool. A portable, version-controlled, AI-readable knowledge base that travels with the product.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The core insight that shaped the architecture: humans ignore documentation that's inconvenient or confusing. Machines don't. If the context lives in the repository and AI agents are instructed to read it before making recommendations, the documentation actually gets used — not because people remembered to check it, but because it's built into the workflow.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 2 --- */}
      <InsightBlock
        showBlueprint
        label="A governance model you can't route around"
        insight="A governance model that's nearly invisible to the people it governs, and nearly impossible for AI tools to skip."
        context="That creates an enforcement mechanism that works not by demanding compliance, but by making the right behavior the path of least resistance."
      />

      <NarrativeBreak variant="marker" marker="The architecture" />

      {/* --- The Architecture --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The PCL is split into two ownership layers, and the split is deliberate.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            <strong className="text-[var(--text-primary)]">Product teams own their context.</strong> The product-specific files — user groups, top workflows, screen records, known problems, decisions, dependencies — are the team's responsibility. They know the product. We provide the structure; they fill it in.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            <strong className="text-[var(--text-primary)]">DesignOps owns the platform layer.</strong> Token architecture, design system status, platform rules, and the AGENTS.md instructions that tell AI tools how to behave in the repository — these are maintained by our team and treated as read-only by product teams. A planned skill will automate the check, flagging when the platform layer is out of date without requiring teams to remember to look.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            This split came from a real frustration: design operations teams have always struggled to maintain governance because humans route around inconvenient constraints.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 3 --- */}
      <InsightBlock
        showConstraint
        label="Governance that actually holds"
        insight="The PCL changes the enforcement mechanism. The rules live in the repository. The AI follows them. No one has to remember to check."
        context="The AGENTS.md file instructs AI agents to read the DesignOps platform layer before making any component or visual recommendation — to never use a primitive token directly, to check for documented design system divergences before flagging violations, to read the dark mode status before recommending dark mode values."
      />

      <NarrativeBreak variant="marker" marker="The intake" />

      {/* --- The Intake --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            A blank PCL is a monstrously long form. The guided intake protocol solves that by turning the initial documentation session into a conversation.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The intake opens with a question before any interview begins: <em>do you have any existing documents you can share?</em> A PRD, a Confluence page, an onboarding doc, an old slide deck. The intake partner reads whatever exists and works from it rather than asking people to reconstruct from memory what's already been written down.
          </p>
          <p className="text-[var(--text-secondary)] mt-6">
            From there, it runs in four passes, each producing a small set of files:
          </p>
          <div className="mt-6 space-y-5">
            {[
              { num: '01', title: 'Core Product Context.', desc: 'What the product does, who uses it, the top workflows, key screens, known problems, and important decisions. If a team stops here, a new designer or AI assistant can still understand the product at a basic level.' },
              { num: '02', title: 'Visual Record.', desc: 'A first map of important screens, states, flows, and snapshot needs.' },
              { num: '03', title: 'Cross-Functional Context.', desc: 'Dependencies, platform usage, technical constraints, and strategic alignment.' },
              { num: '04', title: 'Pattern and Review Context.', desc: 'Reusable design patterns, design system exceptions, and decisions from review that should be promoted into the record.' },
            ].map((item) => (
              <div key={item.num} className="flex gap-5">
                <span className="text-[var(--accent)] font-semibold text-sm mt-0.5 shrink-0 tabular-nums">{item.num}</span>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">{item.title}</strong> {item.desc}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[var(--text-secondary)] mt-6">
            The four-pass structure was developed in collaboration with Codex. That wasn't an accident. One of the observations that shaped the project is that AI tools are better at writing instructions for machines than most people are — not because they're smarter, but because they reason about what will actually be followed rather than what sounds right.
          </p>
        </AnimatedSection>
      </Section>

      <EvidenceStrip
        items={[
          { value: '4', label: 'intake passes' },
          { value: '2', label: 'ownership layers', emphasis: true },
          { value: '1', label: 'example product built' },
        ]}
      />

      <NarrativeBreak variant="marker" marker="One design decision" />

      {/* --- The Guardrail --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The PCL includes a strategic alignment section — a place to note which leadership priorities and initiatives a product is connected to. That context is genuinely useful for framing decisions, staffing conversations, and project briefs.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            But the AGENTS.md instructions include an explicit guardrail: <em>use strategic alignment context for questions about priority, investment rationale, and leadership alignment. Do not use it to override user needs, workflow evidence, known problems, decisions, or implementation constraints.</em>
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            That rule is there because AI tools, given a list of leadership priorities, will sometimes use them to justify recommendations that aren't grounded in how the product actually works or what users actually need.
          </p>
        </AnimatedSection>
      </Section>

      {/* --- Insight 4 --- */}
      <InsightBlock
        showSignal
        label="A deliberate constraint"
        insight="The guardrail is a design decision about what kind of reasoning we want the system to do — and what we don't."
        context="Writing structured rules that make the wrong behavior harder than the right one works. Telling a model 'don't do this' doesn't."
      />

      <NarrativeBreak variant="marker" marker="Where it stands" />

      {/* --- Status --- */}
      <Section>
        <AnimatedSection>
          <p className="text-[var(--text-secondary)]">
            The Product Context Layer is a framework ready for its first real test.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The templates, schema, AGENTS.md, and guided intake protocol are built. A fictional example product demonstrates what a realistic first-pass PCL looks like — complete in some areas, explicitly gapped in others, honest about what it doesn't know. The principle at the bottom of the README says it plainly: <em>keep the first version boring.</em> Markdown files, light structure, clear ownership, and proof that the practice works before anyone builds a platform around it.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The first pilot is in planning. The goal is to validate two things: whether the intake protocol produces a useful first PCL in a reasonable session, and whether AI tools working in a PCL-equipped repository actually produce better, more consistent recommendations than they do without it.
          </p>
          <p className="text-[var(--text-secondary)] mt-4">
            The honest answer is that we don't know yet. But the groundwork is serious, and the hypothesis is grounded in a real problem that isn't going away.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="mt-12">
          <OutcomeGrid
            columns={2}
            variant="featured"
            items={[
              {
                title: 'Run the first pilot',
                description: 'Validate the intake protocol with our own team, then with an identified product team.',
              },
              {
                title: 'Test AI recommendation quality',
                description: 'Measure whether AI tools in a PCL-equipped repo produce more consistent, grounded recommendations.',
              },
              {
                title: 'Automate platform layer checks',
                description: 'Build the skill that flags when the DesignOps platform layer is out of date.',
              },
              {
                title: 'Refine the intake',
                description: 'Update the protocol based on where real teams get stuck and what the first sessions produce.',
              },
            ]}
          />
        </AnimatedSection>
      </Section>

      {/* --- Closing Insight --- */}
      <InsightBlock
        showTransform
        label="The bet"
        insight="The right response to AI-assisted design isn't better prompts — it's better infrastructure."
        context="Design organizations have always struggled to make their knowledge durable. Documentation gets written and ignored. Onboarding takes months. Institutional memory walks out the door when people leave. The Product Context Layer is a bet that a reliable place for context to land changes all three of those things."
      />

      {/* --- Role + Status --- */}
      <Section variant="muted">
        <AnimatedSection>
          <p className="text-[var(--text-tertiary)] text-sm italic">
            Role: Sole designer and architect — concept, schema design, template structure, AGENTS.md, intake protocol, example product, guided intake AI collaboration
          </p>
          <p className="text-[var(--text-tertiary)] text-sm italic mt-2">
            Status: Pre-pilot. Framework complete, first test in planning.
          </p>
        </AnimatedSection>
      </Section>
    </CaseStudyLayout>
  );
}
