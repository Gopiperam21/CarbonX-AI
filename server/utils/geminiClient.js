const axios = require('axios');

const generateRecommendations = async ({ industryId, sector, metrics }) => {
  const prompt = `As a sustainability advisor, provide carbon reduction and green energy recommendations for an industry with sector ${sector} and metrics ${JSON.stringify(metrics)}.`;
  const googleKey = process.env.GOOGLE_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (!googleKey && !geminiKey) {
    return [
      `Review energy usage for ${sector || 'your industry'} and shift toward low-emission equipment.`,
      'Increase predictive maintenance on machinery to reduce waste and reduce CO2 emissions.',
      'Consider solar and battery solutions for peak load periods.'
    ];
  }

  const url = googleKey
    ? `https://gemini.googleapis.com/v1/models/gemini-1.5/recommendations?key=${googleKey}`
    : 'https://api.example-gemini.com/v1/recommendations';

  const headers = googleKey
    ? { 'Content-Type': 'application/json' }
    : { Authorization: `Bearer ${geminiKey}` };

  const response = await axios.post(url, { prompt }, { headers });
  return response.data.suggestions || response.data?.outputs || [];
};

module.exports = { generateRecommendations };
