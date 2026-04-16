export interface PlaybookSkill {
  name: string;
  trigger: string;
  description: string;
  command?: string;
  appliesTo?: string[];
}

export interface PlaybookFramework {
  id: string;
  name: string;
  tagline: string;
  color: string;
  icon: string;
  installCommand?: string;
  localPath: string;
  skills: PlaybookSkill[];
}

export interface McpServer {
  name: string;
  description: string;
  config: string;
  status: 'active' | 'available';
}

export const frameworks: PlaybookFramework[] = [
  {
    id: 'railguard',
    name: 'RAILGUARD',
    tagline: 'AI-Powered Security Analysis',
    color: '#ef4444',
    icon: '🛡',
    localPath: '~/Carnaby And Vine Inventory Management System /railguard-portable/',
    installCommand: 'cp -r railguard-portable/.cursor/rules/ /path/to/project/.cursor/rules/',
    skills: [
      { name: 'Full Security Audit', trigger: '"Security audit" or "Find vulnerabilities"', description: 'Runs complete OWASP Top 10 scan with severity-ranked report', appliesTo: ['All projects'] },
      { name: 'Input Validation', trigger: 'Always on', description: 'Injection prevention and sanitization pattern checks', appliesTo: ['All projects'] },
      { name: 'Authentication Analysis', trigger: 'Always on', description: 'Session management, auth bypass detection', appliesTo: ['All projects'] },
      { name: 'Logic Vulnerability Analysis', trigger: 'Always on', description: 'Business logic flaws, race conditions, IDOR', appliesTo: ['All projects'] },
      { name: 'XSS / SSTI Detection', trigger: 'Always on', description: 'Cross-site scripting and server-side template injection', appliesTo: ['Web apps'] },
      { name: 'Hardcoded Credentials', trigger: 'Always on', description: 'Detects secrets, API keys, passwords in source code', appliesTo: ['All projects'] },
      { name: 'LLM Prompt Injection', trigger: 'AI/LLM integration detected', description: 'Checks for prompt injection vulnerabilities', appliesTo: ['AI-integrated apps'] },
      { name: 'SQL Injection Prevention', trigger: 'Database usage detected', description: 'Parameterized query enforcement', appliesTo: ['Carnaby Inventory', 'Personal OKR'] },
      { name: 'CORS Assessment', trigger: 'CORS implementation detected', description: 'Cross-origin policy severity assessment', appliesTo: ['Web apps'] },
      { name: 'Deserialization Detection', trigger: 'Serialization usage detected', description: 'Unsafe deserialization pattern detection', appliesTo: ['All projects'] },
      { name: 'False Positive Filtering', trigger: 'Always on (final step)', description: 'Eliminates framework-mitigated issues, adjusts severity', appliesTo: ['All projects'] },
      { name: 'Severity Assessment', trigger: 'Always on', description: 'CIA triad scoring with justified severity levels', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'superpowers',
    name: 'Superpowers',
    tagline: 'Agentic Dev Methodology',
    color: '#a855f7',
    icon: '⚡',
    localPath: '~/superpowers/',
    installCommand: '/add-plugin superpowers',
    skills: [
      { name: 'Brainstorming', trigger: '"Help me plan this feature" or starting a new task', description: 'Socratic design refinement — asks questions, explores alternatives, saves design doc', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Using Git Worktrees', trigger: 'After design approval', description: 'Creates isolated branch + workspace, verifies clean test baseline', command: 'Automatic', appliesTo: ['All git repos'] },
      { name: 'Writing Plans', trigger: 'With approved design', description: 'Breaks work into 2-5 min tasks with exact file paths and verification steps', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Subagent-Driven Development', trigger: 'With plan ready', description: 'Dispatches fresh subagent per task, two-stage review (spec compliance + code quality)', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Test-Driven Development', trigger: 'During implementation', description: 'RED-GREEN-REFACTOR: write failing test → minimal code → pass → commit', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Requesting Code Review', trigger: 'Between tasks', description: 'Reviews against plan, reports issues by severity, blocks on critical', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Finishing a Branch', trigger: 'When tasks complete', description: 'Merge/PR/keep/discard decision workflow with cleanup', command: 'Automatic', appliesTo: ['All git repos'] },
      { name: 'Systematic Debugging', trigger: '"Debug this" or investigating errors', description: '4-phase root cause process with defense-in-depth', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Verification Before Completion', trigger: 'After a fix is applied', description: 'Ensures the fix actually resolved the issue', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Executing Plans', trigger: 'Alternative to subagent mode', description: 'Batch execution with human checkpoints', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Dispatching Parallel Agents', trigger: 'Multiple independent tasks', description: 'Concurrent subagent workflows', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Receiving Code Review', trigger: 'When you give feedback', description: 'Structured response to review comments', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Writing Skills', trigger: '"Create a new skill"', description: 'Guide for authoring new Superpowers skills', command: 'Automatic', appliesTo: ['Superpowers'] },
      { name: 'Using Superpowers', trigger: '"What can you do?"', description: 'Introduction to the skills system', command: 'Automatic', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'n8n-skills',
    name: 'n8n Skills',
    tagline: 'Workflow Automation',
    color: '#f97316',
    icon: '🔄',
    localPath: '~/n8n-skills/',
    installCommand: '/plugin install czlonkowski/n8n-skills',
    skills: [
      { name: 'n8n Expression Syntax', trigger: '"How do I write n8n expressions?"', description: 'Correct {{}} syntax, $json/$node variables, webhook data under $json.body', appliesTo: ['n8n workflows'] },
      { name: 'n8n MCP Tools Expert', trigger: '"Find me a Slack node"', description: 'HIGHEST PRIORITY. Tool selection, nodeType formats, validation profiles, smart parameters', appliesTo: ['n8n workflows'] },
      { name: 'n8n Workflow Patterns', trigger: '"Build a webhook workflow"', description: '5 proven patterns: webhook processing, HTTP API, database, AI, scheduled', appliesTo: ['n8n workflows'] },
      { name: 'n8n Validation Expert', trigger: '"Why is validation failing?"', description: 'Error interpretation, false positives, validation loop workflow', appliesTo: ['n8n workflows'] },
      { name: 'n8n Node Configuration', trigger: '"Configure the HTTP Request node"', description: 'Property dependencies, operation-specific requirements, AI connection types', appliesTo: ['n8n workflows'] },
      { name: 'n8n Code JavaScript', trigger: '"Access webhook data in Code node"', description: 'Data access patterns, return format [{json:{...}}], $helpers, 10 production patterns', appliesTo: ['n8n workflows'] },
      { name: 'n8n Code Python', trigger: '"Can I use pandas in Code node?"', description: 'Limitations awareness, no external libs, standard library workarounds', appliesTo: ['n8n workflows'] },
    ],
  },
  {
    id: 'context7',
    name: 'Context7',
    tagline: 'Live Documentation',
    color: '#22c55e',
    icon: '📚',
    localPath: '~/context7/',
    installCommand: 'npx ctx7 setup --cursor',
    skills: [
      { name: 'resolve-library-id', trigger: '"use context7" + library name', description: 'Resolves a library name into a Context7-compatible ID for documentation lookup', command: 'ctx7 library <name> <query>', appliesTo: ['All projects'] },
      { name: 'query-docs', trigger: 'After library resolved, or "use library /supabase/supabase"', description: 'Fetches version-specific docs, code examples, and API references from the source', command: 'ctx7 docs <libraryId> <query>', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'anthropic-skills',
    name: 'Anthropic Skills',
    tagline: 'Official Claude Skills Library',
    color: '#d97706',
    icon: '🧠',
    localPath: '~/anthropics-skills/',
    installCommand: '/plugin install anthropics/skills',
    skills: [
      { name: 'skill-creator', trigger: '"Create a new skill" or "optimize this skill"', description: 'Meta-skill: create, modify, eval, benchmark, and optimize skills', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'mcp-builder', trigger: 'Building an MCP server', description: 'Guide for creating MCP servers with FastMCP (Python) or MCP SDK (TypeScript)', command: 'Automatic', appliesTo: ['MCP projects'] },
      { name: 'frontend-design', trigger: 'Build a web component or page', description: 'Production-grade frontend interfaces that avoid generic AI aesthetics', command: 'Automatic', appliesTo: ['Web projects'] },
      { name: 'webapp-testing', trigger: 'Test this web app', description: 'Playwright-based testing: screenshots, UI verification, browser logs', command: 'Automatic', appliesTo: ['Web projects'] },
      { name: 'claude-api', trigger: 'Code imports anthropic SDK', description: 'Build apps with Claude API, Anthropic SDK, or Agent SDK', command: 'Automatic', appliesTo: ['AI projects'] },
      { name: 'docx', trigger: 'Create/edit a Word document', description: 'Create, read, edit .docx files with formatting, TOC, page numbers', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'pptx', trigger: 'Create/edit a presentation', description: 'Create, read, edit .pptx files with templates and speaker notes', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'pdf', trigger: 'Work with PDF files', description: 'Read, merge, split, rotate, watermark, OCR PDF files', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'xlsx', trigger: 'Create/edit a spreadsheet', description: 'Create, read, edit .xlsx/.csv with formulas, charts, formatting', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'doc-coauthoring', trigger: 'Write documentation or a proposal', description: 'Structured workflow for co-authoring docs, specs, and proposals', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'algorithmic-art', trigger: 'Create generative art', description: 'p5.js generative art with seeded randomness and interactive parameters', command: 'Automatic', appliesTo: ['Creative projects'] },
      { name: 'canvas-design', trigger: 'Create a poster or visual art', description: 'Beautiful visual art in .png and .pdf using design philosophy', command: 'Automatic', appliesTo: ['Creative projects'] },
      { name: 'theme-factory', trigger: 'Apply a theme to an artifact', description: '10 preset themes with colors/fonts for slides, docs, pages', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'web-artifacts-builder', trigger: 'Build a complex HTML artifact', description: 'Multi-component React/Tailwind/shadcn artifacts with routing and state', command: 'Automatic', appliesTo: ['Web projects'] },
      { name: 'internal-comms', trigger: 'Write a status report or update', description: 'Internal communications: reports, newsletters, FAQs, incident reports', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'brand-guidelines', trigger: 'Apply Anthropic brand styling', description: 'Anthropic brand colors and typography for artifacts', command: 'Automatic', appliesTo: ['Anthropic projects'] },
      { name: 'slack-gif-creator', trigger: 'Make a GIF for Slack', description: 'Animated GIFs optimized for Slack constraints', command: 'Automatic', appliesTo: ['Creative projects'] },
    ],
  },
  {
    id: 'gsd',
    name: 'GSD (Get Shit Done)',
    tagline: 'Spec-Driven Development',
    color: '#ec4899',
    icon: '💥',
    localPath: '~/get-shit-done/',
    installCommand: 'npx get-shit-done-cc@latest',
    skills: [
      { name: '/gsd:new-project', trigger: 'Starting a new project', description: 'Full init: questions → research → requirements → roadmap', command: '/gsd:new-project', appliesTo: ['All projects'] },
      { name: '/gsd:discuss-phase', trigger: 'Before planning a phase', description: 'Capture implementation decisions — layout, APIs, interactions, edge cases', command: '/gsd:discuss-phase <N>', appliesTo: ['All projects'] },
      { name: '/gsd:plan-phase', trigger: 'Ready to plan implementation', description: 'Research + create atomic task plans with XML structure + verify', command: '/gsd:plan-phase <N>', appliesTo: ['All projects'] },
      { name: '/gsd:execute-phase', trigger: 'Plans approved', description: 'Run plans in parallel waves, fresh 200k context per plan, commit per task', command: '/gsd:execute-phase <N>', appliesTo: ['All projects'] },
      { name: '/gsd:verify-work', trigger: 'After execution', description: 'Walk through testable deliverables, diagnose failures, create fix plans', command: '/gsd:verify-work <N>', appliesTo: ['All projects'] },
      { name: '/gsd:ship', trigger: 'Verified and ready', description: 'Create PR from verified phase work with auto-generated body', command: '/gsd:ship <N>', appliesTo: ['All projects'] },
      { name: '/gsd:quick', trigger: 'Ad-hoc task', description: 'Fast path: same agents, skips optional steps. --discuss --research --full flags', command: '/gsd:quick', appliesTo: ['All projects'] },
      { name: '/gsd:fast', trigger: 'Trivial inline task', description: 'Skip planning entirely, execute immediately', command: '/gsd:fast <text>', appliesTo: ['All projects'] },
      { name: '/gsd:map-codebase', trigger: 'Existing project analysis', description: 'Spawn parallel agents to analyze stack, architecture, conventions', command: '/gsd:map-codebase', appliesTo: ['Brownfield projects'] },
      { name: '/gsd:next', trigger: 'What should I do next?', description: 'Auto-detect state and run the next logical step', command: '/gsd:next', appliesTo: ['All projects'] },
      { name: '/gsd:progress', trigger: 'Where am I?', description: 'Show current position, what\'s done, what\'s next', command: '/gsd:progress', appliesTo: ['All projects'] },
      { name: '/gsd:debug', trigger: 'Something is broken', description: 'Systematic debugging with persistent state tracking', command: '/gsd:debug <desc>', appliesTo: ['All projects'] },
      { name: '/gsd:review', trigger: 'Code quality check', description: 'Cross-AI peer review of current phase or branch', command: '/gsd:review', appliesTo: ['All projects'] },
      { name: '/gsd:pause-work / resume-work', trigger: 'Stopping or starting a session', description: 'Create handoff JSON when stopping, restore context when resuming', command: '/gsd:pause-work', appliesTo: ['All projects'] },
      { name: '/gsd:complete-milestone', trigger: 'All phases done', description: 'Archive milestone, tag release, start next with /gsd:new-milestone', command: '/gsd:complete-milestone', appliesTo: ['All projects'] },
      { name: '/gsd:ui-phase', trigger: 'Frontend phase', description: 'Generate UI design contract (UI-SPEC.md) for visual phases', command: '/gsd:ui-phase <N>', appliesTo: ['Web projects'] },
    ],
  },
  {
    id: 'stride',
    name: 'Stride Assistant',
    tagline: 'AI Productivity Assistant',
    color: '#06b6d4',
    icon: '🏃',
    localPath: '~/Stride-Assistant/',
    installCommand: 'uv pip install -e ~/Stride-Assistant',
    skills: [
      { name: 'email', trigger: '"Triage my email" or "Search emails about..."', description: 'Email triage, search, and processing with sender allowlists', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'calendar', trigger: '"What meetings do I have?" or "Prep for my next meeting"', description: 'Meeting prep, calendar cleanup, meeting review', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'daily-planning', trigger: '"Plan my day"', description: 'Morning planning with calendar, email, and task integration', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'daily-debrief', trigger: '"Debrief my day"', description: 'End-of-day summary of accomplishments and open items', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'slack', trigger: '"Summarize #channel" or "What happened in Slack?"', description: 'Channel summaries, topic summaries, support analysis', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'jira', trigger: '"Show my Jira board" or "Project updates"', description: 'Kanban summaries and project status updates', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'github', trigger: '"GitHub activity report"', description: 'Activity reports, multi-repo summaries', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'write', trigger: '"Write an email" or "Draft a memo"', description: '13 writing types: email, memo, feedback, promotion packet, meeting summary, newsletter, announcement, etc.', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'meeting', trigger: '"Schedule a meeting" or "Find a room"', description: 'Schedule meetings, manage rooms, move meetings', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'memory', trigger: '"Remember that..." or "What do you know about..."', description: 'Persistent memory: remember, query, review, forget', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'remind', trigger: '"Remind me to..." or "List my reminders"', description: 'Create and manage reminders with thread context', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'obsidian', trigger: '"Add to daily notes" or "Create a task in Obsidian"', description: 'Daily notes, task management, Google Tasks sync', command: 'Automatic', appliesTo: ['Obsidian'] },
      { name: 'weekly-summary', trigger: '"Weekly summary"', description: 'Detailed weekly summary with context sharing', command: 'Automatic', appliesTo: ['Productivity'] },
      { name: 'brainstorm', trigger: '"Let\'s brainstorm..."', description: 'Structured brainstorming sessions', command: 'Automatic', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'vercel-skills',
    name: 'Vercel Skills CLI',
    tagline: 'Universal Skill Installer',
    color: '#f5f5f5',
    icon: '▲',
    localPath: '~/vercel-skills/',
    installCommand: 'npx skills add <repo>',
    skills: [
      { name: 'skills add', trigger: 'Install skills from any repo', description: 'Install skills from GitHub, GitLab, or local path to any of 39+ agents', command: 'npx skills add <owner/repo>', appliesTo: ['All agents'] },
      { name: 'skills find', trigger: 'Search for skills', description: 'Interactive fzf-style search or keyword search across the ecosystem', command: 'npx skills find [query]', appliesTo: ['All agents'] },
      { name: 'skills list', trigger: 'See installed skills', description: 'List all installed skills (project and global scope)', command: 'npx skills list', appliesTo: ['All agents'] },
      { name: 'skills update', trigger: 'Update skills', description: 'Check for and apply updates to all installed skills', command: 'npx skills update', appliesTo: ['All agents'] },
      { name: 'skills remove', trigger: 'Remove skills', description: 'Remove installed skills from specific or all agents', command: 'npx skills remove [skill]', appliesTo: ['All agents'] },
      { name: 'skills init', trigger: 'Create a new skill', description: 'Generate a SKILL.md template to start authoring', command: 'npx skills init [name]', appliesTo: ['All agents'] },
    ],
  },
  {
    id: 'skill-codex',
    name: 'Skill Codex',
    tagline: 'Claude + Codex Peer Review',
    color: '#10b981',
    icon: '🔍',
    localPath: '~/skill-codex/',
    installCommand: 'codex CLI: npm install -g @openai/codex',
    skills: [
      { name: 'codex exec (read-only)', trigger: '"Use codex to analyze this repo"', description: 'Run Codex in read-only sandbox for code analysis, review, and suggestions', command: 'codex exec -m gpt-5.4 --sandbox read-only --full-auto --skip-git-repo-check "prompt" 2>/dev/null', appliesTo: ['All projects'] },
      { name: 'codex exec (write)', trigger: '"Use codex to refactor this"', description: 'Run Codex with workspace write access for automated refactoring and edits', command: 'codex exec -m gpt-5.4 --sandbox workspace-write --full-auto --skip-git-repo-check "prompt" 2>/dev/null', appliesTo: ['All projects'] },
      { name: 'codex resume', trigger: '"Resume the codex session"', description: 'Continue a previous Codex session with a follow-up prompt', command: 'echo "follow-up" | codex exec --skip-git-repo-check resume --last 2>/dev/null', appliesTo: ['All projects'] },
      { name: 'Claude + Codex peer audit', trigger: '"Audit this project with codex"', description: 'Claude delegates analysis to Codex, then critically evaluates the results. Two AI models checking each other.', command: 'Automatic via skill', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'ruflo',
    name: 'Ruflo',
    tagline: 'Multi-Agent Swarm Orchestration',
    color: '#0ea5e9',
    icon: '🌊',
    localPath: '~/ruflo/',
    installCommand: 'npx ruflo init',
    skills: [
      { name: 'Swarm Deploy', trigger: 'Deploy multi-agent swarm', description: 'Deploy intelligent multi-agent swarms for distributed task execution', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'Workflow Orchestration', trigger: 'Coordinate autonomous workflow', description: 'Coordinate autonomous workflows across multiple agents', command: 'Automatic', appliesTo: ['All projects'] },
      { name: 'RAG Integration', trigger: 'Add knowledge retrieval', description: 'Integrate retrieval-augmented generation for context-aware agents', command: 'Automatic', appliesTo: ['AI projects'] },
      { name: 'Agent Management', trigger: 'Manage agents', description: 'Create, configure, and monitor agent instances', command: 'Automatic', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'notebooklm-py',
    name: 'NotebookLM Python',
    tagline: 'Google NotebookLM API + Skill',
    color: '#facc15',
    icon: '📓',
    localPath: '~/notebooklm-py/',
    installCommand: 'pip install notebooklm-py && notebooklm login',
    skills: [
      { name: 'notebooklm create', trigger: 'Create a notebook', description: 'Create NotebookLM notebooks, add sources (URLs, PDFs, YouTube, Drive)', command: 'notebooklm create "name"', appliesTo: ['Research'] },
      { name: 'notebooklm ask', trigger: 'Ask questions about sources', description: 'Chat with your sources, get answers with citations', command: 'notebooklm ask "question"', appliesTo: ['Research'] },
      { name: 'notebooklm generate audio', trigger: 'Generate a podcast', description: 'Generate Audio Overviews (podcasts) in 4 formats, 50+ languages', command: 'notebooklm generate audio "prompt" --wait', appliesTo: ['Content'] },
      { name: 'notebooklm generate video', trigger: 'Generate a video', description: 'Generate video overviews in 3 formats with 9 visual styles', command: 'notebooklm generate video --style whiteboard --wait', appliesTo: ['Content'] },
      { name: 'notebooklm generate quiz', trigger: 'Generate a quiz', description: 'Generate quizzes from sources, export as JSON/Markdown/HTML', command: 'notebooklm generate quiz --difficulty hard', appliesTo: ['Education'] },
      { name: 'notebooklm source add-research', trigger: 'Research a topic', description: 'Web/Drive research agents with auto-import of discovered sources', command: 'notebooklm source add-research "topic"', appliesTo: ['Research'] },
    ],
  },
  {
    id: 'serena',
    name: 'Serena',
    tagline: 'Semantic Code Agent Toolkit',
    color: '#8b5cf6',
    icon: '🔮',
    localPath: '~/serena/',
    installCommand: 'uvx --from git+https://github.com/oraios/serena serena start-mcp-server',
    skills: [
      { name: 'find_symbol', trigger: 'Looking for a function, class, or variable', description: 'Find code symbols by name across the codebase using LSP — no grep needed', command: 'MCP tool', appliesTo: ['All projects'] },
      { name: 'find_referencing_symbols', trigger: 'Where is this used?', description: 'Find all references to a symbol across the codebase', command: 'MCP tool', appliesTo: ['All projects'] },
      { name: 'insert_after_symbol', trigger: 'Add code after a function or class', description: 'Insert code at the symbol level instead of line-based editing', command: 'MCP tool', appliesTo: ['All projects'] },
      { name: 'get_symbol_definition', trigger: 'Go to definition', description: 'Navigate to a symbol definition, like IDE go-to-definition', command: 'MCP tool', appliesTo: ['All projects'] },
      { name: 'replace_symbol_body', trigger: 'Rewrite a function', description: 'Replace the body of a function or method while preserving its signature', command: 'MCP tool', appliesTo: ['All projects'] },
    ],
  },
  {
    id: 'design-pipeline',
    name: 'Design & UI Pipeline',
    tagline: 'Mockup → Assets → Code → Components',
    color: '#ec4899',
    icon: '🎨',
    localPath: 'Multi-tool pipeline',
    skills: [
      { name: 'Stitch (Google)', trigger: 'Design a mockup or UI prototype', description: 'AI design tool with MCP — generate mockups, UI layouts, and visual prototypes from natural language. Connect via MCP at stitch.withgoogle.com', command: 'MCP: stitch.withgoogle.com/docs/mcp/setup', appliesTo: ['Design', 'All projects'] },
      { name: '/generate (Nano Banana)', trigger: 'Generate an image or icon', description: 'Text-to-image, style variations, multiple outputs. Gemini 3.1 Flash / Pro models.', command: '/generate "prompt" --count=3 --styles="watercolor,sketch"', appliesTo: ['Design', 'Assets'] },
      { name: '/edit (Nano Banana)', trigger: 'Edit an existing image', description: 'Modify images with natural language: change backgrounds, add elements, adjust style', command: '/edit image.png "add sunglasses to the person"', appliesTo: ['Design', 'Assets'] },
      { name: '/icon (Nano Banana)', trigger: 'Generate app icons', description: 'App icons, favicons, UI elements in multiple sizes with style options', command: '/icon "logo" --sizes="64,128,256" --type="app-icon"', appliesTo: ['Design', 'Assets'] },
      { name: '/pattern (Nano Banana)', trigger: 'Create patterns/textures', description: 'Seamless patterns, textures, wallpapers with density and color controls', command: '/pattern "geometric" --type="seamless" --style="geometric"', appliesTo: ['Design', 'Assets'] },
      { name: '/diagram (Nano Banana)', trigger: 'Generate a diagram', description: 'Flowcharts, architecture diagrams, wireframes, mind maps, sequence diagrams', command: '/diagram "login flow" --type="flowchart" --style="professional"', appliesTo: ['Design', 'Architecture'] },
      { name: '/story (Nano Banana)', trigger: 'Create visual story/tutorial', description: 'Sequential images for processes, tutorials, timelines (2-8 steps)', command: '/story "how it works" --steps=4 --type="process"', appliesTo: ['Design', 'Content'] },
      { name: 'UI/UX Pro Max', trigger: 'Build production UI with best practices', description: 'Design intelligence skill — component architecture, responsive design, accessibility, animation systems, design tokens. Turns Claude into a senior design engineer.', command: 'Activate via skill install', appliesTo: ['All web projects'] },
      { name: '21st.dev Components', trigger: 'Find UI components', description: 'Browse and use production-ready UI components from the 21st.dev library', command: 'Visit 21st.dev/home', appliesTo: ['All web projects'] },
      { name: '21st.dev Agents SDK', trigger: 'Deploy an AI agent with UI', description: 'Ship AI agents with built-in chat UI, history, spend limits, sandbox execution. Works with Claude and OpenAI.', command: 'npm install @21st/agents-sdk', appliesTo: ['AI projects'] },
    ],
  },
];

export interface QuickCommand {
  command: string;
  description: string;
  category: string;
}

export interface OperationsSection {
  id: string;
  name: string;
  icon: string;
  color: string;
  commands: QuickCommand[];
}

export const operations: OperationsSection[] = [
  {
    id: 'bootstrap',
    name: 'New Project Bootstrap',
    icon: '🏗',
    color: '#eab308',
    commands: [
      { command: 'bash ~/Builder-Lab/scripts/bootstrap-project.sh', description: 'Add ecosystem context to current project (bootstrap rule only)', category: 'Setup' },
      { command: 'bash ~/Builder-Lab/scripts/bootstrap-project.sh --with-railguard', description: 'Add ecosystem context + RAILGUARD security rules', category: 'Setup' },
      { command: 'cp ~/Builder-Lab/projects/_template/.cursor/rules/00-project-bootstrap.mdc .cursor/rules/', description: 'Copy just the bootstrap rule manually', category: 'Manual' },
      { command: 'cp -r ~/Carnaby\\ And\\ Vine\\ Inventory\\ Management\\ System\\ /railguard-portable/rules/*.mdc .cursor/rules/', description: 'Copy just RAILGUARD rules manually', category: 'Manual' },
      { command: 'mkdir -p ~/Builder-Lab/projects/<name> && cp ~/Builder-Lab/projects/_template/*.md ~/Builder-Lab/projects/<name>/', description: 'Create vault entry for a new project', category: 'Obsidian' },
    ],
  },
  {
    id: 'vault-mcp-ops',
    name: 'Vault MCP Tools',
    icon: '◈',
    color: '#a855f7',
    commands: [
      { command: 'create-note (vault, folder, title, content, frontmatter)', description: 'Create a new note with YAML frontmatter in any vault folder', category: 'Write' },
      { command: 'read-note (vault, path)', description: 'Read a note by relative path from either vault', category: 'Read' },
      { command: 'search-vault (vault, query)', description: 'Full-text search across all .md files with line-level matches', category: 'Search' },
      { command: 'list-projects ()', description: 'List all Builder-Lab projects with status from frontmatter', category: 'Projects' },
      { command: 'add-task (project, priority, description)', description: 'Append a task to a project tasks.md under ## Active', category: 'Tasks' },
      { command: 'complete-task (project, taskText)', description: 'Mark a matching task [x] by partial text search', category: 'Tasks' },
      { command: 'triage-inbox (vault)', description: 'List all inbox files with previews for triage', category: 'Inbox' },
      { command: 'get-project-overview (project)', description: 'Read a project overview.md for quick context', category: 'Projects' },
    ],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    icon: '⟐',
    color: '#6366f1',
    commands: [
      { command: 'git status', description: 'Check what files have changed', category: 'Status' },
      { command: 'git diff', description: 'See unstaged changes', category: 'Status' },
      { command: 'git log --oneline -10', description: 'Recent commit history', category: 'Status' },
      { command: 'git add -A && git commit -m "message"', description: 'Stage all and commit', category: 'Commit' },
      { command: 'git push', description: 'Push current branch to remote', category: 'Sync' },
      { command: 'git push -u origin HEAD', description: 'Push new branch and set tracking', category: 'Sync' },
      { command: 'git pull', description: 'Pull latest from remote', category: 'Sync' },
      { command: 'git checkout -b feature/name', description: 'Create and switch to new branch', category: 'Branching' },
      { command: 'git stash && git stash pop', description: 'Temporarily shelve changes', category: 'Branching' },
      { command: 'gh repo create Owner/name --private --source . --push', description: 'Create new GitHub repo from current directory', category: 'GitHub CLI' },
      { command: 'gh pr create --title "title" --body "description"', description: 'Create a pull request', category: 'GitHub CLI' },
      { command: 'gh pr list', description: 'List open pull requests', category: 'GitHub CLI' },
      { command: 'gh issue list', description: 'List open issues', category: 'GitHub CLI' },
      { command: 'gh auth status', description: 'Check GitHub authentication', category: 'GitHub CLI' },
      { command: 'gh repo view --web', description: 'Open current repo on GitHub in browser', category: 'GitHub CLI' },
    ],
  },
  {
    id: 'obsidian',
    name: 'Obsidian Vault Operations',
    icon: '◈',
    color: '#a855f7',
    commands: [
      { command: 'Create projects/<name>/ with overview.md, tasks.md, ideas.md', description: 'Add a new project to Builder-Lab vault (follow _template)', category: 'Projects' },
      { command: 'Update CLAUDE.md connected repos table', description: 'Register a project in the vault-to-repo bridge', category: 'Projects' },
      { command: 'Add [[wiki-link]] in related files', description: 'Cross-link notes to build the knowledge graph', category: 'Linking' },
      { command: 'Mark task [x] in tasks.md', description: 'Complete a task (never delete, mark done)', category: 'Tasks' },
      { command: 'Add [HIGH/MED/LOW] prefix to task', description: 'Set task priority', category: 'Tasks' },
      { command: 'Move inbox item to projects/ or learning/', description: 'Triage inbox items to their proper location', category: 'Triage' },
      { command: 'Append ## Agent Notes below raw diary entry', description: 'Add structure to diary entries without editing originals', category: 'Diary' },
    ],
  },
  {
    id: 'vault-paths',
    name: 'Key Vault Paths',
    icon: '📂',
    color: '#14b8a6',
    commands: [
      { command: '~/Netflix-Brain/', description: 'Work vault — NEO Program, VPN, VLAN, Deal Work', category: 'Netflix-Brain' },
      { command: '~/Netflix-Brain/01_Projects/', description: 'Active Netflix project notes', category: 'Netflix-Brain' },
      { command: '~/Netflix-Brain/10_Deal-Context/', description: 'Controlled zone — summarize only, no analysis', category: 'Netflix-Brain' },
      { command: '~/Netflix-Brain/20_Production-Sensitive/', description: 'Restricted zone — organize only, no analysis', category: 'Netflix-Brain' },
      { command: '~/Builder-Lab/', description: 'Personal projects vault — Carnaby, OKR, Superpowers, etc.', category: 'Builder-Lab' },
      { command: '~/Builder-Lab/projects/', description: 'All project folders (overview.md + tasks.md + ideas.md each)', category: 'Builder-Lab' },
      { command: '~/Builder-Lab/inbox/', description: 'Quick capture — unsorted thoughts, triage later', category: 'Builder-Lab' },
      { command: '~/Builder-Lab/personal/diary/', description: 'Journal entries (never edit raw content)', category: 'Builder-Lab' },
      { command: '~/Builder-Lab/learning/', description: 'Research notes, courses, tutorials', category: 'Builder-Lab' },
    ],
  },
  {
    id: 'project-commands',
    name: 'Project-Specific Commands',
    icon: '🚀',
    color: '#f97316',
    commands: [
      { command: 'cd ~/Cursor\\ Skills\\ and\\ More/ai-systems-explorer && npm run dev', description: 'Start AI Systems Explorer dev server', category: 'AI Systems Explorer' },
      { command: 'cd ~/Carnaby\\ And\\ Vine\\ Inventory\\ Management\\ System && npm run dev', description: 'Start Carnaby Inventory locally', category: 'Carnaby & Vine' },
      { command: 'cd ~/Carnaby_and_Vine_Configurator_v2 && npm run dev', description: 'Start Box Configurator locally', category: 'Carnaby & Vine' },
      { command: 'cd ~/personal-okr && pnpm dev', description: 'Start Personal OKR locally', category: 'Personal OKR' },
      { command: 'cd ~/dinner-tech && npm run dev', description: 'Start Dinner Tech locally', category: 'Dinner Tech' },
      { command: 'cd ~/Fantasy_Art_Generator && python generate.py', description: 'Run Fantasy Art batch generator', category: 'Fantasy Art' },
      { command: 'cd ~/vecna-enrichment && npm run web', description: 'Start VECNA Enrichment web UI', category: 'VECNA' },
      { command: 'cd ~/vecna-enrichment && npm start', description: 'Start VECNA Enrichment CLI', category: 'VECNA' },
    ],
  },
  {
    id: 'cursor-commands',
    name: 'Cursor & Agent Commands',
    icon: '⌨',
    color: '#3b82f6',
    commands: [
      { command: '/add-plugin superpowers', description: 'Install Superpowers plugin in Cursor', category: 'Plugins' },
      { command: '/plugin install czlonkowski/n8n-skills', description: 'Install n8n Skills (Claude Code)', category: 'Plugins' },
      { command: 'npx ctx7 setup --cursor', description: 'Set up Context7 MCP server for Cursor', category: 'Setup' },
      { command: '"Security audit"', description: 'Trigger RAILGUARD full security scan', category: 'Triggers' },
      { command: '"use context7"', description: 'Fetch live library docs into current prompt', category: 'Triggers' },
      { command: '"use library /supabase/supabase"', description: 'Fetch docs for a specific library by ID', category: 'Triggers' },
      { command: '"Help me plan this feature"', description: 'Trigger Superpowers brainstorming workflow', category: 'Triggers' },
      { command: '"Debug this"', description: 'Trigger Superpowers systematic debugging', category: 'Triggers' },
      { command: '"Build a webhook workflow"', description: 'Trigger n8n Workflow Patterns skill', category: 'Triggers' },
      { command: '"Use codex to analyze this repo"', description: 'Trigger Codex peer review — Claude + Codex audit together', category: 'Triggers' },
      { command: '"Audit this project with codex"', description: 'Full Claude + Codex peer audit of current project', category: 'Triggers' },
    ],
  },
];

export const mcpServers: McpServer[] = [
  { name: 'Vault', description: 'Structured Obsidian vault access — create-note, read-note, search, tasks, triage inbox', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Context7', description: 'Live library documentation for any prompt', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Sequential Thinking', description: 'Structured step-by-step problem-solving with revision and branching', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Memory', description: 'Persistent knowledge graph — entities, relations, observations across sessions', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Sentry', description: 'Error tracking — access issues, errors, releases, Seer AI analysis via OAuth', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Shopify Dev', description: 'Shopify API docs, schema introspection, GraphQL/Liquid validation', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Supabase', description: 'Database operations for Carnaby Inventory + Personal OKR', config: 'Cursor plugin', status: 'active' },
  { name: 'Figma', description: 'Read designs, create diagrams, Code Connect mappings', config: 'Cursor plugin', status: 'active' },
  { name: 'Recipe Research', description: 'Recipe data for Dinner Tech meal planning', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'N-Tech Data', description: 'Netflix internal data via Presto', config: '~/.cursor/mcp.json', status: 'active' },
  { name: 'Browser (Cursor)', description: 'Web automation, screenshots, page interaction, testing', config: 'Cursor built-in', status: 'active' },
  { name: 'Browser MCP', description: 'Automate your real Chrome browser — logged in, stealth, local', config: 'Chrome extension', status: 'available' },
  { name: 'Firecrawl', description: 'Web scraping + AI interaction — scrape, interact, extract via API', config: 'API key', status: 'available' },
];
