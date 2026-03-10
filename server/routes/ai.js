const express = require('express');
const Groq = require('groq-sdk');
const requireAuth = require('../middleware/requireAuth');
const router = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

router.post('/generate-post', requireAuth, async (req, res) => {
  const { businessType, location, keywords } = req.body;
  if (!businessType || !location || !keywords) {
    return res.status(400).json({ error: 'businessType, location, and keywords are required' });
  }
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You are a Google Business Profile marketing expert. Generate engaging, local SEO-optimized posts.' },
        {
          role: 'user',
          content: `Create a Google Business post for:\nBusiness Type: ${businessType}\nLocation: ${location}\nTarget Keywords: ${keywords}\n\nProvide:\n1. POST: (150-300 words, engaging and local SEO friendly)\n2. CAPTION: (1-2 sentences)\n3. HASHTAGS: (10 relevant hashtags)\n\nFormat with clear labels: POST:, CAPTION:, HASHTAGS:`
        }
      ],
      temperature: 0.7,
      max_tokens: 600
    });

    const content = completion.choices[0]?.message?.content;
    const postMatch = content.match(/POST:([\s\S]*?)(?=CAPTION:|$)/i);
    const captionMatch = content.match(/CAPTION:([\s\S]*?)(?=HASHTAGS:|$)/i);
    const hashtagsMatch = content.match(/HASHTAGS:([\s\S]*?)$/i);

    res.json({
      post: postMatch?.[1]?.trim() || content,
      caption: captionMatch?.[1]?.trim() || '',
      hashtags: hashtagsMatch?.[1]?.trim() || ''
    });
  } catch (error) {
    console.error('Groq error:', error);
    res.status(500).json({ error: 'Failed to generate post' });
  }
});

router.post('/respond-review', requireAuth, async (req, res) => {
  const { reviewText, rating, businessName } = req.body;
  if (!reviewText) return res.status(400).json({ error: 'reviewText is required' });

  try {
    const tone = rating >= 4 ? 'grateful and warm' : rating >= 3 ? 'understanding and helpful' : 'empathetic and solution-focused';
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You are a professional business owner responding to Google reviews. Be authentic, professional, and specific.' },
        {
          role: 'user',
          content: `Write a professional Google review response for ${businessName || 'our business'}.\n\nCustomer Review (${rating}/5 stars): "${reviewText}"\n\nTone: ${tone}\nLength: 80-150 words. Be specific to the review content.`
        }
      ],
      temperature: 0.6,
      max_tokens: 300
    });
    res.json({ response: completion.choices[0]?.message?.content?.trim() });
  } catch (error) {
    console.error('Groq error:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

module.exports = router;
