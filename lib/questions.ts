export interface Question {
  id: number
  type: 'choice' | 'slider' | 'food' | 'text'
  label: string
  text: string
  options?: { emoji: string; label: string; score: number }[]
  sliderLabels?: [string, string, string]
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'choice',
    label: 'Feelings ✨ Q1 of 10',
    text: 'Agar koi tumhari choti-choti baatein yaad rakhe — tumhara mood, tumhari aadat, tumhari pasand — to tumhe kaisa feel hota hai? 🥹',
    options: [
      { emoji: '🥹', label: 'Dil touch ho jaata hai, bahut zyada', score: 5 },
      { emoji: '😊', label: 'Bohot sweet lagta hai, warm feel aata hai', score: 4 },
      { emoji: '🙂', label: 'Achha lagta hai, par zyada sochti nahi', score: 2 },
      { emoji: '😶', label: 'Honestly koi khaas fark nahi padta', score: 1 },
    ],
  },
  {
    id: 2,
    type: 'slider',
    label: 'Connection 💫 Q2 of 10',
    text: 'Kisi special person ke saath late-night baatein — jo expect se zyada lambi ho jayein, sab kuch aur kuch bhi nahi — tumhare liye kitna matter karta hai? 🌙✨',
    sliderLabels: ['Zyada nahi', 'Thoda achha lagta hai', 'Sab kuch hai yeh 💖'],
  },
  {
    id: 3,
    type: 'food',
    label: 'Comfort 🌷 Q3 of 10',
    text: 'Inme se kaun sa moment tumhara perfect comfort wala feel deta hai? 💕',
    options: [
      { emoji: '☕', label: 'Cozy sa coffee date', score: 3 },
      { emoji: '🌙', label: 'Late-night dil ki baatein', score: 4 },
      { emoji: '🥛', label: 'Doodhu break 💕', score: 5 },
      { emoji: '🛵', label: 'Sudden food trip pe nikal jaana', score: 4 },
    ],
  },
  {
    id: 4,
    type: 'choice',
    label: 'Kya Matters Karta Hai 💌 Q4 of 10',
    text: 'Kaise log dheere-dheere dil ke bohot close aane lagte hain? Kaunsi cheez unhe emotionally important banati hai? 👀💕',
    options: [
      { emoji: '💬', label: 'Aam dino mein bhi check-in karna', score: 4 },
      { emoji: '🎁', label: 'Sirf mere liye kuch special banana', score: 5 },
      { emoji: '😂', label: 'Bina reason ke mujhe smile dena', score: 4 },
      { emoji: '🤗', label: 'Bas zaroorat pe saath hona', score: 3 },
    ],
  },
  {
    id: 5,
    type: 'choice',
    label: 'Rishte 🌹 Q5 of 10',
    text: 'Ek normal dosti aur kuch alag — us "alag" wali feeling mein tumhare liye kya hota hai? 🫶',
    options: [
      { emoji: '🫶', label: 'Ek aisi feeling jo explain nahi hoti, bas pata hoti hai', score: 5 },
      { emoji: '💭', label: 'Bina reason ke unka khayal aa jaata hai', score: 5 },
      { emoji: '🤝', label: 'Gehri trust aur poora comfort', score: 3 },
      { emoji: '⏱️', label: 'Bas saath bitaya hua waqt aur purani yaadein', score: 2 },
    ],
  },
  {
    id: 6,
    type: 'food',
    label: 'Foodie Feels 🍕 Q6 of 10',
    text: 'Kisi special person ke saath dream food date — inme se kaunsa scene sabse zyada dil ko bhaye? 😋💕',
    options: [
      { emoji: '🍕', label: 'Pizza night, bas hum dono', score: 4 },
      { emoji: '🍦', label: 'Raat ko ice cream walk pe jaana', score: 5 },
      { emoji: '🍜', label: 'Baarish mein garam noodles', score: 4 },
      { emoji: '🧇', label: 'Sunday ka cute breakfast date', score: 3 },
    ],
  },
  {
    id: 7,
    type: 'choice',
    label: 'Future Vibes 🌈 Q7 of 10',
    text: 'Abhi is waqt, kaisa future sabse zyada comforting lagta hai tumhe? 🌅',
    options: [
      { emoji: '🌅', label: 'Ek khaas insaan ke saath saath grow karna', score: 5 },
      { emoji: '✈️', label: 'Kisi aise insaan ke saath adventure jo mujhe samjhe', score: 4 },
      { emoji: '🏡', label: 'Ek sukoon bhari zindagi, pyaar aur apnapan ke saath', score: 4 },
      { emoji: '🦋', label: 'Abhi sab figure out ho raha hai, aur that\'s okay 🦋', score: 2 },
    ],
  },
  {
    id: 8,
    type: 'slider',
    label: 'Abhi Is Pal 💗 Q8 of 10',
    text: 'Yeh jo connection hai — yeh tumhare life ke baaki sab connections se kitna alag feel hota hai? 💭',
    sliderLabels: ['Baaki sab jaisa hi', 'Thoda sa alag', 'Bohot alag hai yeh 💖'],
  },
  {
    id: 9,
    type: 'choice',
    label: 'Tum 🌸 Q9 of 10',
    text: 'Agar koi roz, har din, chote-chote tareekon se tumhara khayal rakhe — bina bolye, bina dikhaye — to tumhare liye uska kya matlab hoga? 🥹',
    options: [
      { emoji: '🥹', label: 'Sach mein, yeh sab kuch hoga mere liye', score: 5 },
      { emoji: '💖', label: 'Feel karungi ki koi mujhe sach mein dekh raha hai', score: 5 },
      { emoji: '😊', label: 'Yeh bohot sundar aur rare cheez hai', score: 3 },
      { emoji: '🤔', label: 'Sochungi ki itna kyun care karta/karti hai', score: 1 },
    ],
  },
  {
    id: 10,
    type: 'text',
    label: 'Last wala 💌 Q10 of 10',
    text: 'Ek word mein batao — yeh website open karke abhi tumhe kaisa feel ho raha hai? 🌸',
  },
]

// ── Scoring ──────────────────────────────────────────────────────────────────

export interface ScoreResult {
  total: number
  average: number
  tier: 1 | 2 | 3 | 4
  emoji: string
  title: string
  badge: string
  desc: string
  nikeshMessage: string
}

export function calculateScore(answers: Record<number, number | string>): ScoreResult {
  const numericAnswers = Object.entries(answers)
    .filter(([, v]) => typeof v === 'number')
    .map(([, v]) => v as number)

  const total = numericAnswers.reduce((a, b) => a + b, 0)
  const average = numericAnswers.length > 0 ? total / numericAnswers.length : 2

  let tier: 1 | 2 | 3 | 4
  let emoji: string
  let title: string
  let badge: string
  let desc: string
  let nikeshMessage: string

  if (average >= 4.2) {
    tier = 1
    emoji = '💖'
    title = 'This bond feels genuinely special'
    badge = 'Strong emotional warmth ✨'
    desc =
      'Hmm… someone quietly enjoys a certain presence in their life more than they might say out loud. This connection feels meaningful — the kind that lingers in thoughts and smiles. 🌹'
    nikeshMessage = 'The answers here whisper something beautiful — that real care, real attention, real effort… they don\'t go unnoticed. This connection is something worth cherishing. 💕'
  } else if (average >= 3.4) {
    tier = 2
    emoji = '🌷'
    title = 'A quietly growing connection'
    badge = 'Growing emotional comfort 🌸'
    desc =
      'Some bonds don\'t announce themselves loudly — they just quietly become important. This one seems to be doing exactly that. 💕'
    nikeshMessage = 'There\'s warmth here, and warmth is where the most beautiful things begin. Some stories unfold slowly — and the slow ones are always the most meaningful. 🌹'
  } else if (average >= 2.5) {
    tier = 3
    emoji = '✨'
    title = 'Comfortable and curious'
    badge = 'Warm curiosity 💫'
    desc =
      'There\'s comfort here, and comfort is where beautiful things begin. This connection is still finding its shape — and that\'s actually lovely. 🌸'
    nikeshMessage = 'Not every feeling announces itself at once. Sometimes things take time — and time is something worth giving to something that already feels comfortable. ✨'
  } else {
    tier = 4
    emoji = '🌸'
    title = 'Still exploring, beautifully'
    badge = 'Open heart 🌼'
    desc =
      'Feelings take time. And someone who\'s still figuring it all out is someone who feels things deeply — one day at a time. 💖'
    nikeshMessage = 'Every beautiful connection starts as a question. The fact that you\'re here, feeling something — that matters more than any answer. 🌸'
  }

  return { total, average, tier, emoji, title, badge, desc, nikeshMessage }
}

// ── Email summary builder ────────────────────────────────────────────────────

export function buildEmailSummary(
  answers: Record<number, number | string>,
  result: ScoreResult,
  questions: Question[]
): string {
  const answerRows = questions
    .map((q) => {
      const ans = answers[q.id]
      if (ans === undefined) return ''
      if (q.type === 'slider') {
        const stars = ['', '⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐', '⭐⭐⭐⭐⭐']
        return `<tr><td style="padding:8px 12px;color:#7d4060;font-size:14px;vertical-align:top">${q.text}</td><td style="padding:8px 12px;font-weight:500;color:#c94f84">${stars[ans as number] ?? ans} (${ans}/5)</td></tr>`
      }
      if (q.type === 'choice' || q.type === 'food') {
        const opt = q.options?.find((o) => o.score === (ans as number))
        return `<tr><td style="padding:8px 12px;color:#7d4060;font-size:14px;vertical-align:top">${q.text}</td><td style="padding:8px 12px;font-weight:500;color:#c94f84">${opt ? `${opt.emoji} ${opt.label}` : ans} (score: ${ans})</td></tr>`
      }
      if (q.type === 'text') {
        return `<tr><td style="padding:8px 12px;color:#7d4060;font-size:14px;vertical-align:top">${q.text}</td><td style="padding:8px 12px;font-weight:500;color:#c94f84;font-style:italic">"${ans}"</td></tr>`
      }
      return ''
    })
    .filter(Boolean)
    .join('')

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:'DM Sans',Arial,sans-serif;background:#fff0f5;margin:0;padding:20px">
  <div style="max-width:600px;margin:0 auto">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#e8679e,#c94f84);border-radius:20px 20px 0 0;padding:32px 28px;text-align:center">
      <div style="font-size:40px;margin-bottom:8px">🌹</div>
      <h1 style="color:#fff;font-size:22px;margin:0 0 6px;font-family:Georgia,serif">Saloni's Response Summary</h1>
      <p style="color:rgba(255,255,255,0.85);font-size:14px;margin:0">Romantic Vibe Reading — For Nikesh 💌</p>
    </div>

    <!-- Result Banner -->
    <div style="background:#fff;border-left:4px solid #c94f84;padding:20px 24px;margin:0">
      <div style="font-size:32px;margin-bottom:8px">${result.emoji}</div>
      <h2 style="color:#c94f84;font-size:20px;margin:0 0 6px;font-family:Georgia,serif">${result.title}</h2>
      <span style="background:#ffd6e7;color:#a8366a;border-radius:50px;padding:4px 14px;font-size:13px;font-weight:500">${result.badge}</span>
      <p style="color:#7d4060;margin:12px 0 0;font-size:14px;line-height:1.6">${result.desc}</p>
    </div>

    <!-- Score Card -->
    <div style="background:#fce4ec;padding:16px 24px;display:flex;gap:16px">
      <div style="background:#fff;border-radius:12px;padding:12px 20px;text-align:center;flex:1">
        <div style="font-size:11px;color:#c94f84;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">Avg Score</div>
        <div style="font-size:24px;font-weight:600;color:#c94f84">${result.average.toFixed(1)}<span style="font-size:14px;color:#e8679e">/5</span></div>
      </div>
      <div style="background:#fff;border-radius:12px;padding:12px 20px;text-align:center;flex:1">
        <div style="font-size:11px;color:#c94f84;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">Tier</div>
        <div style="font-size:24px;font-weight:600;color:#c94f84">${result.tier}<span style="font-size:14px;color:#e8679e">/4</span></div>
      </div>
      <div style="background:#fff;border-radius:12px;padding:12px 20px;text-align:center;flex:1">
        <div style="font-size:11px;color:#c94f84;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">Vibe</div>
        <div style="font-size:22px">${result.tier === 1 ? '🔥' : result.tier === 2 ? '💕' : result.tier === 3 ? '✨' : '🌸'}</div>
      </div>
    </div>

    <!-- Answers Table -->
    <div style="background:#fff;padding:20px 24px">
      <h3 style="color:#3d1a2e;font-size:16px;margin:0 0 12px;font-family:Georgia,serif">All Responses</h3>
      <table style="width:100%;border-collapse:collapse">
        <thead>
          <tr style="background:#fff0f5">
            <th style="padding:8px 12px;text-align:left;font-size:12px;color:#a8366a;font-weight:600;text-transform:uppercase;letter-spacing:0.08em">Question</th>
            <th style="padding:8px 12px;text-align:left;font-size:12px;color:#a8366a;font-weight:600;text-transform:uppercase;letter-spacing:0.08em">Answer</th>
          </tr>
        </thead>
        <tbody>
          ${answerRows}
        </tbody>
      </table>
    </div>

    <!-- Nikesh's Interpretation -->
    <div style="background:linear-gradient(135deg,#fff0f5,#fce4ec);padding:20px 24px;border-top:1px solid #ffd6e7">
      <h3 style="color:#c94f84;font-size:15px;margin:0 0 8px;font-family:Georgia,serif">💌 What this means</h3>
      <p style="color:#7d4060;font-size:14px;line-height:1.7;margin:0;font-style:italic">"${result.nikeshMessage}"</p>
    </div>

    <!-- Footer -->
    <div style="background:#c94f84;border-radius:0 0 20px 20px;padding:16px 24px;text-align:center">
      <p style="color:rgba(255,255,255,0.85);font-size:12px;margin:0">Made with 💕 by Nikesh, just for Saloni 🌹</p>
    </div>

  </div>
</body>
</html>
  `.trim()
}
