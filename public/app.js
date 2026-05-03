const QUESTIONS = [
  "Describe a moment when you knew something was true but couldn't prove it. What did you do with that knowing?",
  "What's a belief you hold that you suspect was handed to you rather than arrived at yourself?",
  "Where in your life do you perform certainty you don't actually feel?",
  "What question keeps returning to you that you've quietly stopped expecting to be answered?",
  "When you imagine your future, what part of it feels most like a fabrication?",
  "What do you most want to understand — but suspect would change you if you did?"
]

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const state = {
  currentQuestion: 0,
  answers: []
}

function showState(id) {
  document.querySelectorAll('.state').forEach(s => s.classList.remove('active'))
  document.getElementById(`state-${id}`).classList.add('active')
}

function startQuiz() {
  showState('quiz')
  renderQuestion()
}

function renderQuestion() {
  document.getElementById('quiz-question').textContent = QUESTIONS[state.currentQuestion]
  const answer = document.getElementById('quiz-answer')
  answer.value = ''
  document.getElementById('btn-next').disabled = true
  answer.focus()
}

function nextQuestion() {
  const answer = document.getElementById('quiz-answer').value.trim()
  if (!answer) return

  state.answers.push(answer)

  if (state.currentQuestion < QUESTIONS.length - 1) {
    state.currentQuestion++
    renderQuestion()
  } else {
    submitAnswers()
  }
}

async function submitAnswers() {
  showState('loading')

  try {
    const res = await fetch('/api/synthesize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: state.answers })
    })

    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = await res.json()
    renderOutput(data)
    showState('output')
  } catch (err) {
    const errEl = document.getElementById('error-msg')
    errEl.textContent = 'Something went wrong. Please try again.'
    errEl.style.display = 'block'
    setTimeout(() => { errEl.style.display = 'none' }, 5000)
    showState('intro')
    state.currentQuestion = 0
    state.answers = []
  }
}

function renderOutput(data) {
  document.getElementById('profile-line').textContent = data.profile_line
  document.getElementById('share-profile-line').textContent = data.profile_line

  renderRadialGraph('#radial-graph', data.axes, data.blind_spots, 380)
  renderRadialGraph('#share-graph', data.axes, data.blind_spots, 280)

  renderBlindSpots(data.references)
  renderDeepeningQuestions(data.deepening_questions)
  renderThinkers(data.thinkers)
  renderActions(data.actions)
}

function renderBlindSpots(references) {
  document.getElementById('blind-spots').innerHTML = references.map(ref => `
    <div class="blind-spot-card">
      <p class="plain">${escapeHtml(ref.plain)}</p>
      <p class="source">${escapeHtml(ref.source)}</p>
    </div>
  `).join('')
}

function renderDeepeningQuestions(questions) {
  document.getElementById('deepening-questions').innerHTML = questions.map(q =>
    `<p class="deepening-q">${escapeHtml(q)}</p>`
  ).join('')
}

function renderThinkers(thinkers) {
  document.getElementById('thinkers').innerHTML = thinkers.map(t => `
    <div class="thinker-card">
      <p class="name">${escapeHtml(t.name)}</p>
      <p class="why">${escapeHtml(t.why)}</p>
    </div>
  `).join('')
}

function renderActions(actions) {
  document.getElementById('actions').innerHTML = actions.map(a =>
    `<p class="action-item">${escapeHtml(a)}</p>`
  ).join('')
}

function renderRadialGraph(selector, axes, blindSpots, size) {
  const el = document.querySelector(selector)
  if (!el) return
  el.innerHTML = ''

  const axisNames = Object.keys(axes)
  const n = axisNames.length
  const cx = size / 2
  const cy = size / 2
  const maxR = size * 0.37
  const levels = 4
  const angleSlice = (Math.PI * 2) / n

  const svg = d3.select(el)
    .append('svg')
    .attr('viewBox', `0 0 ${size} ${size}`)

  const g = svg.append('g').attr('transform', `translate(${cx},${cy})`)

  for (let level = 1; level <= levels; level++) {
    g.append('circle')
      .attr('r', (maxR / levels) * level)
      .attr('fill', 'none')
      .attr('stroke', '#ccc')
      .attr('stroke-width', 0.5)
  }

  axisNames.forEach((name, i) => {
    const angle = angleSlice * i - Math.PI / 2
    const x = Math.cos(angle) * maxR
    const y = Math.sin(angle) * maxR
    const isBlindSpot = blindSpots.includes(name)

    g.append('line')
      .attr('x1', 0).attr('y1', 0)
      .attr('x2', x).attr('y2', y)
      .attr('stroke', '#ccc')
      .attr('stroke-width', 0.5)

    const labelR = maxR + size * 0.065
    g.append('text')
      .attr('x', Math.cos(angle) * labelR)
      .attr('y', Math.sin(angle) * labelR)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', size * 0.028)
      .attr('font-family', 'Courier New, monospace')
      .attr('fill', isBlindSpot ? '#c45c3b' : '#1a1a1a')
      .attr('font-weight', isBlindSpot ? 'bold' : 'normal')
      .text(name)
  })

  const points = axisNames.map((name, i) => {
    const angle = angleSlice * i - Math.PI / 2
    const r = (axes[name] / 100) * maxR
    return [Math.cos(angle) * r, Math.sin(angle) * r]
  })

  const lineGen = d3.line().x(d => d[0]).y(d => d[1]).curve(d3.curveLinearClosed)

  g.append('path')
    .datum(points)
    .attr('d', lineGen)
    .attr('fill', '#4a6fa5')
    .attr('fill-opacity', 0.15)
    .attr('stroke', '#4a6fa5')
    .attr('stroke-width', 2)

  blindSpots.forEach(name => {
    const i = axisNames.indexOf(name)
    if (i === -1) return
    const angle = angleSlice * i - Math.PI / 2
    const r = (axes[name] / 100) * maxR
    g.append('circle')
      .attr('cx', Math.cos(angle) * r)
      .attr('cy', Math.sin(angle) * r)
      .attr('r', size * 0.016)
      .attr('fill', '#c45c3b')
  })
}

async function shareResult() {
  const card = document.getElementById('share-card')
  if (!card) return

  const canvas = await html2canvas(card, { backgroundColor: '#f5f0e8', scale: 2 })
  const link = document.createElement('a')
  link.download = 'uncertainty-map.png'
  link.href = canvas.toDataURL()
  link.click()
}

document.getElementById('btn-begin').addEventListener('click', startQuiz)
document.getElementById('btn-next').addEventListener('click', nextQuestion)
document.getElementById('quiz-answer').addEventListener('input', e => {
  document.getElementById('btn-next').disabled = e.target.value.trim().length === 0
})
document.getElementById('quiz-answer').addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) nextQuestion()
})
document.getElementById('btn-share').addEventListener('click', shareResult)
