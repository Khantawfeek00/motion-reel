# Components Reference (Reconstructed from `src/components.jsx`)

| Component | Best For | Key Props |
| :--- | :--- | :--- |
| `CardFan` | Options, pillars, attributes | `items`, `highlight`, `top`, `spread` |
| `Terminal` | CLI commands, logs, build output | `cmd`, `lines`, `typeAt`, `dark` |
| `ChatPrompt` | AI prompts, CTAs | `label`, `text`, `pasteAt`, `sendAt` |
| `Stamp` | Verdicts, pass/fail callouts | `text`, `at`, `rot`, `tone` |
| `RankPanel` | Scored lists, benchmarks | `title`, `rows: [{ score, text, tone }]` |
| `PhonePost` | Social copy, truncation demos | `handle`, `caption`, `cutAt` |
| `CheckRows` | Audits, checklists | `rows: [{ label, detail, status }]` |
| `WordSwap` | Copy redlines, before/after text | `tokens` |
| `SortTable` | Live re-ordering data | `title`, `rows`, `sortAt` |
| `CompareCards` | Side-by-side KPIs | `cards: [{ title, big, sub, accent }]` |
| `CheckGrid` | 2x2 capability matrix | `items: [{ label, ok }]` |
| `Coin` | Uncertainty / odds | `symbol`, `at` |
| `ProCon` | Tradeoffs, balanced takes | `proTitle`, `conTitle`, `pro`, `con` |
| `Timeline` | Processes, steps, history | `steps: [{ label, detail }]` |
| `StatLockup` | Hero sourced number | `value`, `prefix`, `suffix`, `label`, `source` |
| `BarChart` | Numeric comparisons | `title`, `rows: [{ label, value, hot }]` |
| `QuoteCard` | Short attributed quote (<15 words) | `quote`, `source` |
| `Approval` | Human-in-the-loop confirmation | `title`, `sub`, `clickAt` |
| `ChipCloud` | Feature tags, topics | `items`, `highlight` |
