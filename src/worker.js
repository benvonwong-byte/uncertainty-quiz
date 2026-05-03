import Anthropic from '@anthropic-ai/sdk'
import { knowledgeBase, formatForPrompt } from './knowledge-base.js'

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
  "deepening_questions": [
    "<question 1>",
    "<question 2>",
    "<question 3>"
  ],
  "references": [
    {
      "plain": "<plain language explanation of the idea>",
      "source": "<Author (year) — Title>",
      "axis": "<which blind spot axis this illuminates>"
    }
  ],
  "thinkers": [
    {
      "name": "<thinker name>",
      "why": "<one plain sentence on why this person would be valuable to this specific user>",
      "axis": "<which blind spot axis>"
    }
  ],
  "actions": [
    "<concrete, specific action — sensory and doable>",
    "<concrete, specific action>"
  ]
}

## Scoring Rules

For each axis, detect whether this uncertainty domain is PRESENT, OBLIQUELY PRESENT, or ABSENT in how this person describes their inner life. You are mapping terrain, not evaluating quality.

- 60–100: Domain is active and alive in their language
- 20–59: Domain is present but peripheral
- 0–19: Domain is absent — unexamined certainty lives here

The 2 lowest-scoring axes are blind_spots. All references, thinkers, and deepening_questions must illuminate these blind spots — not reinforce what they already know.

## Profile Line Rules

The profile_line must be one sentence, surprising, poetic, specific to THIS person's answers. Never generic. Never a list. Make it worth screenshotting.

## Plain Language Rules

Translate all academic concepts into ordinary human language first. The source citation follows as a pointer for depth — never lead with jargon.`
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders() }
  })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() })
    }

    if (request.method === 'POST' && url.pathname === '/api/synthesize') {
      return handleSynthesize(request, env)
    }

    // All other routes fall through to Cloudflare Assets (serves public/)
    return env.ASSETS.fetch(request)
  }
}

async function handleSynthesize(request, env) {
  const apiKey = env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return jsonResponse({ error: 'Server configuration error' }, 500)
  }

  let body
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400)
  }

  const { answers } = body
  if (!Array.isArray(answers) || answers.length !== 6) {
    return jsonResponse({ error: 'Expected answers array with exactly 6 items' }, 400)
  }

  const emptyAnswers = answers.filter(a => !a || typeof a !== 'string' || a.trim().length === 0)
  if (emptyAnswers.length > 0) {
    return jsonResponse({ error: 'All 6 answers must be non-empty strings' }, 400)
  }

  const userMessage = QUESTIONS.map((q, i) =>
    `Q${i + 1}: ${q}\nA${i + 1}: ${answers[i].trim()}`
  ).join('\n\n')

  const kbText = formatForPrompt(knowledgeBase)
  const client = new Anthropic({ apiKey })

  let result
  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: buildSystemPrompt(kbText),
      messages: [{ role: 'user', content: userMessage }]
    })

    const raw = response.content[0].text.trim()
    const cleaned = raw.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')
    result = JSON.parse(cleaned)
  } catch (err) {
    console.error('Synthesis error:', err.message)
    return jsonResponse({ error: 'Synthesis failed. Please try again.' }, 500)
  }

  // Validate expected fields are present
  if (!result.axes || !result.blind_spots || !result.profile_line) {
    return jsonResponse({ error: 'Incomplete synthesis response' }, 500)
  }

  const missingAxes = AXES.filter(a => typeof result.axes[a] !== 'number')
  if (missingAxes.length > 0) {
    return jsonResponse({ error: 'Incomplete synthesis response' }, 500)
  }

  if (!Array.isArray(result.blind_spots) || result.blind_spots.length !== 2) {
    result.blind_spots = AXES
      .sort((a, b) => result.axes[a] - result.axes[b])
      .slice(0, 2)
  }

  return jsonResponse(result)
}
