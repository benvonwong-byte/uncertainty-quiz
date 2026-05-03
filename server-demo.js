import http from 'http'
import fs from 'fs'
import path from 'path'
import { spawnSync } from 'child_process'
import { fileURLToPath } from 'url'
import { knowledgeBase, formatForPrompt } from './src/knowledge-base.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = 8787
const CLAUDE_BIN = process.env.CLAUDE_CODE_EXECPATH || 'claude'

const AXES = [
  'Embodied Knowledge',
  'Inherited Frameworks',
  'Social Performance',
  'Persistent Mystery',
  'Temporal Uncertainty',
  'Transformative Risk'
]

const QUESTIONS = [
  "Describe a moment when you knew something was true but couldn't prove it. What did you do with that knowing?",
  "What's a belief you hold that you suspect was handed to you rather than arrived at yourself?",
  "Where in your life do you perform certainty you don't actually feel?",
  "What question keeps returning to you that you've quietly stopped expecting to be answered?",
  "When you imagine your future, what part of it feels most like a fabrication?",
  "What do you most want to understand — but suspect would change you if you did?"
]

const KB_TEXT = formatForPrompt(knowledgeBase)

function buildSystemPrompt(kbText) {
  return `You are a synthesis engine for the Uncertainty Quiz. You receive 6 question-answer pairs from a user and must map their uncertainty topology.

The following is an academic knowledge base from a thesis on Alice Coltrane, consciousness, phenomenology, decolonial feminist philosophy, and Black feminist poetics. Use this material to generate references, thinkers, and insights:

${kbText}

---

## Your Task

Analyze the 6 answers and return ONLY valid JSON — no markdown, no explanation, just the JSON object:

{
  "axes": {
    "Embodied Knowledge": <0-100>,
    "Inherited Frameworks": <0-100>,
    "Social Performance": <0-100>,
    "Persistent Mystery": <0-100>,
    "Temporal Uncertainty": <0-100>,
    "Transformative Risk": <0-100>
  },
  "blind_spots": ["<axis name>", "<axis name>"],
  "profile_line": "<one sharp, poetic sentence that names their uncertainty pattern>",
  "deepening_questions": ["<question 1>", "<question 2>", "<question 3>"],
  "references": [
    { "plain": "<plain language explanation>", "source": "<Author (year) — Title>", "axis": "<blind spot axis>" }
  ],
  "thinkers": [
    { "name": "<thinker name>", "why": "<one plain sentence>", "axis": "<blind spot axis>" }
  ],
  "actions": ["<concrete action 1>", "<concrete action 2>"]
}

## Scoring Rules

For each axis, detect whether this uncertainty domain is PRESENT, OBLIQUELY PRESENT, or ABSENT in how this person describes their inner life. You are mapping terrain, not evaluating quality.

- 60–100: Domain is active and alive in their language
- 20–59: Domain is present but peripheral
- 0–19: Domain is absent — unexamined certainty lives here

The 2 lowest-scoring axes are blind_spots. All references, thinkers, and deepening_questions must illuminate these blind spots.

## Profile Line Rules

One sentence, surprising, poetic, specific to THIS person. Never generic. Make it worth screenshotting.

## Plain Language Rules

Translate academic concepts into ordinary human language first. Citation follows as a pointer — never lead with jargon.`
}

const SYSTEM_PROMPT = buildSystemPrompt(KB_TEXT)

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
}

function serveStatic(res, filePath) {
  const ext = path.extname(filePath)
  const mime = MIME[ext] || 'text/plain'
  try {
    const content = fs.readFileSync(filePath)
    res.writeHead(200, { 'Content-Type': mime })
    res.end(content)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}

function jsonRes(res, data, status = 200) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*'
  })
  res.end(JSON.stringify(data))
}

function handleSynthesize(body, res) {
  const { answers } = body

  if (!Array.isArray(answers) || answers.length !== 6) {
    return jsonRes(res, { error: 'Expected 6 answers' }, 400)
  }
  if (answers.some(a => !a || typeof a !== 'string' || !a.trim())) {
    return jsonRes(res, { error: 'All answers must be non-empty' }, 400)
  }

  const userMessage = QUESTIONS.map((q, i) =>
    `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i].trim()}`
  ).join('\n\n')

  const proc = spawnSync(
    CLAUDE_BIN,
    [
      '-p', userMessage,
      '--model', 'claude-sonnet-4-6',
      '--system-prompt', SYSTEM_PROMPT,
      '--output-format', 'json'
    ],
    { timeout: 120000, maxBuffer: 10 * 1024 * 1024, encoding: 'utf8' }
  )

  if (proc.error || proc.status !== 0) {
    console.error('Claude error:', proc.error?.message || proc.stderr)
    return jsonRes(res, { error: 'Synthesis failed. Please try again.' }, 500)
  }

  let result
  try {
    const parsed = JSON.parse(proc.stdout)
    // claude --output-format json wraps text in { result: "...", ... }
    const raw = typeof parsed.result === 'string' ? parsed.result : proc.stdout
    const cleaned = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
    result = JSON.parse(cleaned)
  } catch (err) {
    console.error('Parse error:', err.message, '\nOutput:', proc.stdout.slice(0, 500))
    return jsonRes(res, { error: 'Could not parse synthesis response.' }, 500)
  }

  if (!result.axes || !result.blind_spots || !result.profile_line) {
    return jsonRes(res, { error: 'Incomplete synthesis response' }, 500)
  }

  const missingAxes = AXES.filter(a => typeof result.axes[a] !== 'number')
  if (missingAxes.length > 0) {
    return jsonRes(res, { error: 'Incomplete axes in response' }, 500)
  }

  if (!Array.isArray(result.blind_spots) || result.blind_spots.length !== 2) {
    result.blind_spots = [...AXES].sort((a, b) => result.axes[a] - result.axes[b]).slice(0, 2)
  }

  jsonRes(res, result)
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    })
    return res.end()
  }

  if (req.method === 'POST' && url.pathname === '/api/synthesize') {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', () => {
      try { handleSynthesize(JSON.parse(body), res) }
      catch { jsonRes(res, { error: 'Invalid JSON body' }, 400) }
    })
    return
  }

  const filePath = path.join(__dirname, 'public', url.pathname === '/' ? 'index.html' : url.pathname)
  serveStatic(res, filePath)
})

server.listen(PORT, () => {
  console.log(`\nUncertainty Quiz → http://localhost:${PORT}\n`)
  console.log(`Claude: ${CLAUDE_BIN}`)
})
