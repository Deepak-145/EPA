const axios = require('axios');
const Employee = require('../models/Employee');

// POST /api/ai/recommend  { employeeId }
exports.recommend = async (req, res, next) => {
  try {
    const { employeeId } = req.body;
    const emp = await Employee.findById(employeeId);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) return res.status(500).json({ message: 'OPENROUTER_API_KEY not configured' });

    const prompt = `Analyze this employee performance data and provide:
1. Promotion recommendation (yes/no with reason)
2. Training suggestions (array of strings)
3. Improvement feedback (string)
4. Overall ranking assessment (excellent/good/average/needs-improvement)

Employee data:
${JSON.stringify(
  {
    name: emp.name,
    department: emp.department,
    skills: emp.skills,
    performanceScore: emp.performanceScore,
    experience: emp.experience,
  },
  null,
  2
)}

Return STRICTLY valid JSON with keys: promotion, training, feedback, ranking.`;

    const { data } = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'arcee-ai/trinity-large-thinking:free',
        messages: [
          { role: 'system', content: 'You are an HR analytics assistant. Always reply with valid JSON only.' },
          { role: 'user', content: prompt },
        ],
        response_format: { type: 'json_object' },
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const content = data?.choices?.[0]?.message?.content || '';

let parsed = {};

try {
const cleaned = content
.replace(/`json/g, '')
    .replace(/`/g, '')
.trim();

parsed = JSON.parse(cleaned);
} catch (e) {
parsed = {
promotion: 'Promotion recommendation unavailable',
training: ['Communication', 'Leadership'],
feedback: content || 'No feedback available',
ranking: 'average',
};
}

res.json({
employee: emp,
recommendation: {
promotion: parsed.promotion || 'N/A',
training: parsed.training || [],
feedback: parsed.feedback || 'N/A',
ranking: parsed.ranking || 'average',
},
});

  } catch (err) {
    if (err.response) {
      return res
        .status(err.response.status)
        .json({ message: 'AI provider error', detail: err.response.data });
    }
    next(err);
  }
};
