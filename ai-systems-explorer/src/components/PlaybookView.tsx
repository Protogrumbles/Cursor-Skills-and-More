import { useState } from 'react';
import { ChevronDown, ChevronRight, Terminal, Plug, Copy, Command, Layers } from 'lucide-react';
import { frameworks, mcpServers, operations, type PlaybookFramework } from '../data/playbookData';

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

function FrameworkCard({ fw, expanded, onToggle }: { fw: PlaybookFramework; expanded: boolean; onToggle: () => void }) {
  const [filter, setFilter] = useState('');

  const filtered = fw.skills.filter(s =>
    !filter || s.name.toLowerCase().includes(filter.toLowerCase())
      || s.trigger.toLowerCase().includes(filter.toLowerCase())
      || s.description.toLowerCase().includes(filter.toLowerCase())
      || s.appliesTo?.some(a => a.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
        style={{ background: expanded ? `${fw.color}10` : 'var(--color-surface-raised)' }}
      >
        <span className="text-lg">{fw.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">{fw.name}</span>
            <span
              className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
              style={{ background: `${fw.color}20`, color: fw.color }}
            >
              {fw.skills.length} skills
            </span>
          </div>
          <div className="text-[11px] text-text-muted mt-0.5">{fw.tagline}</div>
        </div>
        {expanded ? <ChevronDown size={14} className="text-text-muted" /> : <ChevronRight size={14} className="text-text-muted" />}
      </button>

      {expanded && (
        <div className="border-t border-border">
          {/* Install command */}
          {fw.installCommand && (
            <div className="px-4 py-2 border-b border-border flex items-center gap-2 bg-surface">
              <Terminal size={11} className="text-text-muted flex-shrink-0" />
              <code className="text-[11px] font-mono text-accent-green flex-1 truncate">{fw.installCommand}</code>
              <button
                onClick={() => copyToClipboard(fw.installCommand!)}
                className="p-1 rounded hover:bg-surface-hover text-text-muted flex-shrink-0"
                title="Copy install command"
              >
                <Copy size={11} />
              </button>
            </div>
          )}

          {/* Path */}
          <div className="px-4 py-1.5 border-b border-border bg-surface">
            <span className="text-[10px] text-text-muted font-mono">{fw.localPath}</span>
          </div>

          {/* Filter */}
          {fw.skills.length > 5 && (
            <div className="px-4 py-2 border-b border-border bg-surface">
              <input
                type="text"
                placeholder="Filter skills..."
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="w-full text-xs px-2 py-1 bg-surface-raised text-text-primary rounded border border-border focus:border-border-bright focus:outline-none placeholder:text-text-muted"
              />
            </div>
          )}

          {/* Skills table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface">
                  {['Skill', 'Trigger', 'What It Does', 'Applies To'].map(h => (
                    <th key={h} className="text-[9px] uppercase tracking-wider font-semibold text-text-muted py-1.5 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((skill, i) => (
                  <tr key={i} className="border-b border-border hover:bg-surface-hover transition-colors">
                    <td className="py-2 px-4">
                      <div className="text-xs font-medium text-text-primary whitespace-nowrap">{skill.name}</div>
                      {skill.command && (
                        <div className="flex items-center gap-1 mt-0.5">
                          <code className="text-[10px] font-mono text-accent-cyan">{skill.command}</code>
                        </div>
                      )}
                    </td>
                    <td className="py-2 px-4">
                      <span
                        className="text-[11px] px-1.5 py-0.5 rounded font-mono"
                        style={{
                          background: skill.trigger === 'Always on' || skill.trigger === 'Automatic' ? `${fw.color}15` : 'var(--color-surface)',
                          color: skill.trigger === 'Always on' || skill.trigger === 'Automatic' ? fw.color : 'var(--color-text-secondary)',
                        }}
                      >
                        {skill.trigger}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <span className="text-[11px] text-text-secondary">{skill.description}</span>
                    </td>
                    <td className="py-2 px-4">
                      <div className="flex flex-wrap gap-1">
                        {skill.appliesTo?.map(a => (
                          <span key={a} className="text-[9px] px-1 py-0.5 rounded bg-surface border border-border text-text-muted whitespace-nowrap">{a}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function PlaybookView() {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(['railguard']));

  const toggle = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalSkills = frameworks.reduce((sum, fw) => sum + fw.skills.length, 0);

  return (
    <div className="w-full h-full overflow-auto bg-surface p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-lg font-semibold text-text-primary">Playbook</h1>
          <p className="text-xs text-text-muted mt-1">
            {frameworks.length} frameworks &middot; {totalSkills} skills &middot; {mcpServers.length} MCP servers
          </p>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-3">
          {frameworks.map(fw => (
            <button
              key={fw.id}
              onClick={() => toggle(fw.id)}
              className="rounded-lg border border-border px-3 py-2.5 text-left transition-colors hover:border-border-bright"
              style={{ background: expandedIds.has(fw.id) ? `${fw.color}08` : 'var(--color-surface-raised)' }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm">{fw.icon}</span>
                <span className="text-xs font-semibold text-text-primary">{fw.name}</span>
              </div>
              <div className="text-[20px] font-bold" style={{ color: fw.color }}>{fw.skills.length}</div>
              <div className="text-[10px] text-text-muted">skills</div>
            </button>
          ))}
        </div>

        {/* Workspace Modes */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted flex items-center gap-1.5">
            <Layers size={12} />
            Workspace Modes
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface-raised">
                  {['Say This', 'Activates', 'Primary Tools'].map(h => (
                    <th key={h} className="text-[9px] uppercase tracking-wider font-semibold text-text-muted py-2 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { trigger: 'Switch to Design Mode', workspace: 'Web Design & UI/UX', tools: 'Stitch, Nano Banana, UI/UX Pro Max, Figma, 21st.dev', color: '#ec4899' },
                  { trigger: 'Switch to Backend Mode', workspace: 'Product Logic & Backend', tools: 'Supabase, Context7, Serena, Superpowers, GSD', color: '#6366f1' },
                  { trigger: 'Switch to QA Mode', workspace: 'Quality Assurance', tools: 'Skill Codex, TDD, webapp-testing, Sentry', color: '#f97316' },
                  { trigger: 'Switch to Security Mode', workspace: 'Security & Hardening', tools: 'RAILGUARD, Skill Codex, Sentry MCP', color: '#ef4444' },
                  { trigger: 'Switch to Creative Mode', workspace: 'Game Design & Creative', tools: 'Fantasy Art Generator, Nano Banana, algorithmic-art', color: '#a855f7' },
                  { trigger: 'Switch to Godot Mode', workspace: 'Godot Game Dev', tools: 'Godot MCP (149 tools), Godogen, Runtime Bridge, Fantasy Art Gen', color: '#478cbf' },
                  { trigger: 'Switch to Research Mode', workspace: 'Research & Experimentation', tools: 'AutoResearch, NotebookLM, Sequential Thinking, Context7', color: '#06b6d4' },
                  { trigger: 'Switch to Multi-Agent Mode', workspace: 'Multi-Agent Coordination', tools: 'Claude Peers, Ruflo, OpenSpace, CLI-Anything', color: '#8b5cf6' },
                  { trigger: 'Switch to Automation Mode', workspace: 'Productivity & Automation', tools: 'Stride, n8n Skills, Vault MCP, NotebookLM', color: '#14b8a6' },
                  { trigger: 'Switch to Knowledge Mode', workspace: 'Knowledge Management', tools: 'Vault MCP, Sequential Thinking, Memory MCP', color: '#3b82f6' },
                ].map(row => (
                  <tr key={row.trigger} className="border-b border-border hover:bg-surface-hover transition-colors group">
                    <td className="py-2 px-4">
                      <div className="flex items-center gap-1.5">
                        <code className="text-[11px] font-mono text-accent-cyan">"{row.trigger}"</code>
                        <button
                          onClick={() => copyToClipboard(row.trigger)}
                          className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-surface-active text-text-muted transition-opacity"
                          title="Copy"
                        >
                          <Copy size={10} />
                        </button>
                      </div>
                    </td>
                    <td className="py-2 px-4">
                      <span
                        className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                        style={{ background: `${row.color}20`, color: row.color }}
                      >
                        {row.workspace}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <span className="text-[10px] text-text-secondary">{row.tools}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-[10px] text-text-muted px-1">
            Workspace modes filter which tools are prioritized. Global tools (Context7, Vault MCP, Memory, Git) remain available in all modes. Defined in <code className="text-accent-cyan">ai-atlas.json</code>.
          </div>
        </div>

        {/* Quick Phrases by Context */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted flex items-center gap-1.5">
            <Terminal size={12} />
            Quick Phrases by Context
          </div>
          <div className="text-[10px] text-text-muted px-1 mb-2">
            Say these phrases in any project to trigger specific behaviors. Combine them for multi-step workflows.
          </div>
          {[
            { category: 'QA & Testing', color: '#f97316', phrases: [
              { phrase: 'Run Playwright tests on this page', does: 'Launch Playwright MCP to navigate, interact, and verify UI elements' },
              { phrase: 'Screenshot every route in this app', does: 'Playwright captures full-page screenshots of each route for visual regression' },
              { phrase: 'Test all form inputs for XSS', does: 'Playwright fills forms with XSS payloads, RAILGUARD validates the defense' },
              { phrase: 'Use codex to peer review this file', does: 'Codex CLI runs independent analysis, Claude evaluates and discusses disagreements' },
              { phrase: 'Write tests first, then implement', does: 'Superpowers TDD: RED → GREEN → REFACTOR cycle' },
              { phrase: 'Verify this actually works', does: 'Superpowers verification-before-completion — confirms the fix resolved the issue' },
              { phrase: 'Check Sentry for errors in this component', does: 'Sentry MCP searches for errors in the specified file and proposes solutions' },
            ]},
            { category: 'Design & UI', color: '#ec4899', phrases: [
              { phrase: 'Design a mockup for this feature', does: 'Stitch MCP generates AI mockups from your description' },
              { phrase: 'Generate icons for this app', does: 'Nano Banana creates app icons in multiple sizes and styles' },
              { phrase: 'Make this UI production-grade', does: 'UI/UX Pro Max skill applies accessibility, design tokens, and responsive patterns' },
              { phrase: 'Find a component for this', does: '21st.dev component library search for reusable UI building blocks' },
              { phrase: 'Use context7 for Tailwind docs', does: 'Context7 fetches live Tailwind CSS documentation into your prompt' },
            ]},
            { category: 'Debugging', color: '#ef4444', phrases: [
              { phrase: 'Debug this systematically', does: 'Superpowers 4-phase root cause process with defense-in-depth' },
              { phrase: 'Use sequential thinking to analyze this', does: 'Sequential Thinking MCP breaks the problem into revisable steps with branching' },
              { phrase: 'Check the runtime for errors', does: 'Godot: game_get_errors + game_get_logs. Web: Playwright console capture' },
              { phrase: '/gsd:debug describe the issue', does: 'GSD systematic debugging with persistent state tracking' },
            ]},
            { category: 'Security', color: '#dc2626', phrases: [
              { phrase: 'Security audit', does: 'Full RAILGUARD 8-pillar scan: OWASP Top 10, credentials, XSS, CORS, injection' },
              { phrase: 'Audit this project with codex', does: 'Claude + Codex dual-model peer review for code quality + security overlap' },
              { phrase: 'Check for hardcoded secrets', does: 'RAILGUARD hardcoded-credentials-detection with context analysis' },
              { phrase: 'Set up Sentry monitoring', does: 'Sentry MCP creates project, configures DSN, sets up instrumentation' },
            ]},
            { category: 'Documentation & Research', color: '#06b6d4', phrases: [
              { phrase: 'use context7', does: 'Fetch live, version-specific docs for any library into your prompt' },
              { phrase: 'use library /supabase/supabase', does: 'Context7 direct library access — skip the search step' },
              { phrase: 'Search the vault for X', does: 'Vault MCP full-text search across all Obsidian notes' },
              { phrase: 'List my projects', does: 'Vault MCP shows all Builder-Lab projects with status' },
              { phrase: 'Remember that...', does: 'Memory MCP persists entities and observations across sessions' },
              { phrase: 'Create a notebook from these sources', does: 'NotebookLM Python creates research notebook with auto-import' },
            ]},
            { category: 'Health Check & Performance', color: '#0ea5e9', phrases: [
              { phrase: 'Run a health check on this project', does: 'Playwright verifies all pages work + screenshots + console errors, then analyzes performance and suggests optimizations' },
              { phrase: 'Verify every route loads correctly', does: 'Playwright MCP navigates all routes, captures screenshots, flags any errors or broken elements' },
              { phrase: 'Screenshot every page and flag errors', does: 'Playwright captures full-page screenshots of each route and reports console errors' },
              { phrase: 'Analyze this app for performance issues', does: 'Reviews bundle size, rendering bottlenecks, unnecessary re-renders, lazy loading opportunities' },
              { phrase: 'Check bundle size and suggest optimizations', does: 'Analyzes build output, identifies heavy dependencies, suggests code splitting and tree shaking' },
              { phrase: 'Profile this page for slow renders', does: 'Identifies React re-render issues, expensive computations, missing memoization' },
              { phrase: 'Run Lighthouse-style audit on this app', does: 'Checks Core Web Vitals patterns: LCP, FID, CLS, accessibility, SEO, best practices' },
            ]},
            { category: 'Project Management', color: '#22c55e', phrases: [
              { phrase: '/gsd:new-project', does: 'GSD full init: questions → research → requirements → roadmap' },
              { phrase: '/gsd:next', does: 'GSD auto-detects state and runs the next logical step' },
              { phrase: 'Help me plan this feature', does: 'Superpowers brainstorming: Socratic design refinement → saved design doc' },
              { phrase: 'Add a task to project-name', does: 'Vault MCP appends task to the project tasks.md under ## Active' },
              { phrase: '/gsd:progress', does: 'GSD shows current position, what is done, what is next' },
            ]},
          ].map(section => (
            <div key={section.category} className="rounded-lg border border-border overflow-hidden mb-2">
              <div className="flex items-center gap-2 px-4 py-1.5 bg-surface-raised">
                <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: section.color }}>{section.category}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <tbody>
                    {section.phrases.map((p, i) => (
                      <tr key={i} className="border-t border-border hover:bg-surface-hover transition-colors group">
                        <td className="py-1.5 px-4 w-1/3">
                          <div className="flex items-center gap-1.5">
                            <code className="text-[11px] font-mono text-accent-cyan">{p.phrase}</code>
                            <button
                              onClick={() => copyToClipboard(p.phrase)}
                              className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-surface-active text-text-muted transition-opacity"
                              title="Copy"
                            >
                              <Copy size={10} />
                            </button>
                          </div>
                        </td>
                        <td className="py-1.5 px-4 text-[10px] text-text-secondary">{p.does}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Frameworks */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted">Frameworks & Skills</div>
          {frameworks.filter(fw => fw.id !== 'design-pipeline').map(fw => (
            <FrameworkCard key={fw.id} fw={fw} expanded={expandedIds.has(fw.id)} onToggle={() => toggle(fw.id)} />
          ))}
        </div>

        {/* Design & UI Pipeline */}
        {frameworks.filter(fw => fw.id === 'design-pipeline').map(fw => (
          <div key={fw.id} className="space-y-3">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted">Design & UI Pipeline</div>
            <div className="rounded-lg border border-border overflow-hidden bg-surface-raised/50 px-4 py-3 mb-3">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span className="px-2 py-1 rounded bg-surface border border-border text-accent-purple font-medium">Stitch</span>
                <span className="text-text-muted">→</span>
                <span className="px-2 py-1 rounded bg-surface border border-border text-accent-orange font-medium">Nano Banana</span>
                <span className="text-text-muted">→</span>
                <span className="px-2 py-1 rounded bg-surface border border-border text-accent-blue font-medium">UI/UX Pro Max</span>
                <span className="text-text-muted">→</span>
                <span className="px-2 py-1 rounded bg-surface border border-border text-accent-green font-medium">21st.dev</span>
              </div>
              <div className="text-[10px] text-text-muted mt-2">
                AI mockups → Asset generation → Production implementation → Component library & deployment
              </div>
            </div>
            <FrameworkCard fw={fw} expanded={expandedIds.has(fw.id)} onToggle={() => toggle(fw.id)} />
          </div>
        ))}

        {/* Operations & Commands */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted flex items-center gap-1.5">
            <Command size={12} />
            Operations & Commands
          </div>
          {operations.map(section => (
            <div key={section.id} className="rounded-lg border border-border overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-surface-raised">
                <span className="text-sm">{section.icon}</span>
                <span className="text-xs font-semibold text-text-primary">{section.name}</span>
                <span
                  className="text-[10px] font-semibold px-1.5 py-0.5 rounded ml-1"
                  style={{ background: `${section.color}20`, color: section.color }}
                >
                  {section.commands.length}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-t border-b border-border bg-surface">
                      {['Command / Action', 'Description', 'Category'].map(h => (
                        <th key={h} className="text-[9px] uppercase tracking-wider font-semibold text-text-muted py-1.5 px-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.commands.map((cmd, i) => (
                      <tr key={i} className="border-b border-border hover:bg-surface-hover transition-colors group">
                        <td className="py-1.5 px-4">
                          <div className="flex items-center gap-1.5">
                            <code className="text-[11px] font-mono text-accent-cyan">{cmd.command}</code>
                            <button
                              onClick={() => copyToClipboard(cmd.command)}
                              className="p-0.5 rounded opacity-0 group-hover:opacity-100 hover:bg-surface-active text-text-muted transition-opacity"
                              title="Copy"
                            >
                              <Copy size={10} />
                            </button>
                          </div>
                        </td>
                        <td className="py-1.5 px-4 text-[11px] text-text-secondary">{cmd.description}</td>
                        <td className="py-1.5 px-4">
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-surface border border-border text-text-muted whitespace-nowrap">{cmd.category}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* MCP Servers */}
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider font-semibold text-text-muted flex items-center gap-1.5">
            <Plug size={12} />
            MCP Servers
          </div>
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border bg-surface-raised">
                  {['Server', 'Description', 'Config', 'Status'].map(h => (
                    <th key={h} className="text-[9px] uppercase tracking-wider font-semibold text-text-muted py-2 px-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mcpServers.map(srv => (
                  <tr key={srv.name} className="border-b border-border hover:bg-surface-hover transition-colors">
                    <td className="py-2 px-4 text-xs font-medium text-text-primary">{srv.name}</td>
                    <td className="py-2 px-4 text-[11px] text-text-secondary">{srv.description}</td>
                    <td className="py-2 px-4 text-[10px] font-mono text-text-muted">{srv.config}</td>
                    <td className="py-2 px-4">
                      <span className="flex items-center gap-1.5 text-[10px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                        <span className="text-text-secondary capitalize">{srv.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
