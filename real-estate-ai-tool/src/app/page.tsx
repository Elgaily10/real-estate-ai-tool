'use client';

import { useState } from 'react';

export default function LeadGeneratorPage() {
  const [businessType, setBusinessType] = useState('');
  const [campaignGoal, setCampaignGoal] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setResult('');

    try {
      const res = await fetch('/api/generate-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessType, campaignGoal }),
      });

      const data = await res.json();
      if (data.result) {
        setResult(data.result);
      } else {
        setResult('Something went wrong.');
      }
    } catch (err) {
      console.error(err);
      setResult('Error generating lead.');
    }

    setLoading(false);
  };

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Lead Generator</h1>

      <input
        type="text"
        placeholder="Business Type (e.g., Real Estate)"
        value={businessType}
        onChange={(e) => setBusinessType(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded mb-3"
      />

      <input
        type="text"
        placeholder="Campaign Goal (e.g., Get more buyer leads)"
        value={campaignGoal}
        onChange={(e) => setCampaignGoal(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded mb-3"
      />

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Lead Campaign'}
      </button>

      {result && (
        <div className="mt-6 p-4 bg-gray-100 border rounded">
          <h2 className="font-semibold mb-2">Generated Campaign:</h2>
          <p>{result}</p>
        </div>
      )}
    </main>
  );
}

