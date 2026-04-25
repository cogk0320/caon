export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { text, imageBase64, imageType } = req.body

  if (!text && !imageBase64) {
    return res.status(400).json({ error: '분석할 내용이 없어' })
  }

  const prompt = `장기렌트카 계약서를 분석해줘. 반드시 아래 JSON 형식만 응답해. 마크다운 없이 순수 JSON만.

{
  "monthly": 월납입금숫자,
  "total": 총비용숫자,
  "rate": 실질연이율숫자,
  "deposit": 선납금숫자,
  "term": 계약기간개월숫자,
  "residual": 잔존가치숫자,
  "carName": "차량명",
  "carType": "small|mid|suv|large|ev|lux",
  "score": 고객유리도0~100,
  "pctVsAvg": 평균대비퍼센트차이숫자,
  "risks": [
    {"level": "high|mid|low", "title": "위험항목제목", "desc": "설명"}
  ],
  "summary": "2문장요약",
  "savings": 절약가능금액숫자,
  "commEst": 추정모집인수수료숫자,
  "verdict": "bad|warn|ok"
}`

  let messages = []

  if (imageBase64) {
    messages = [{
      role: 'user',
      content: [
        {
          type: 'image',
          source: {
            type: 'base64',
            media_type: imageType || 'image/jpeg',
            data: imageBase64,
          }
        },
        { type: 'text', text: prompt }
      ]
    }]
  } else {
    messages = [{
      role: 'user',
      content: `${text}\n\n${prompt}`
    }]
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1200,
        system: '장기렌트카 계약 분석 전문가야. 소비자 보호 관점에서 불리한 조건과 모집인 수수료 구조를 찾아내. 반드시 순수 JSON만 응답해. 절대 마크다운 사용 금지.',
        messages,
      })
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Anthropic API error:', data)
      return res.status(500).json({ error: 'AI 분석 실패' })
    }

    const raw = data.content?.find(b => b.type === 'text')?.text || '{}'
    const clean = raw.replace(/```json|```/g, '').trim()

    let result
    try {
      result = JSON.parse(clean)
    } catch (e) {
      return res.status(500).json({ error: '파싱 실패', raw: clean })
    }

    return res.status(200).json(result)

  } catch (error) {
    console.error('Server error:', error)
    return res.status(500).json({ error: '서버 오류' })
  }
}
