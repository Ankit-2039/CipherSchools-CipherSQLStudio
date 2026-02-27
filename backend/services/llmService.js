const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const getHint = async (question, userQuery) => {
  const response = await groq.chat.completions.create({
    model: 'llama-3.1-8b-instant',  // updated model
    messages: [
      {
        role: 'user',
        content: `
You are a SQL tutor helping a student learn SQL.

The student is working on this assignment:
"${question}"

The student has written this query so far:
"${userQuery || 'Nothing yet'}"

Your job is to give ONE short helpful hint that guides them in the right direction.

Rules you must follow:
- Do NOT give the full solution or complete query
- Do NOT write any SQL code
- Give only a conceptual hint or point them to the right SQL concept
- Keep your hint to 2-3 sentences maximum
- Be encouraging and friendly

Respond with just the hint text, nothing else.
        `,
      },
    ],
    max_tokens: 150,
    temperature: 0.7,
  });

  return response.choices[0].message.content.trim();
};

module.exports = { getHint };