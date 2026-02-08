"use client";
import { useState } from "react";

export default function PoetryWriter() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generatePoem = () => {
    if (!topic) return;
    setIsLoading(true);

    fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5-nano",
        messages: [
          {
            role: "system",
            content:
              "You are an AI Poetry Writer.",
          },
          {
            role: "user",
            content: `Write a poem on this topic: ${topic}`,
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "poetry_output",
            schema: {
              type: "object",
              properties: {
                title: {
                  type: "string",
                  description: "Title of the poem",
                },
                poem: {
                  type: "string",
                  description: "The full poem with line breaks",
                },
                theme: {
                  type: "string",
                  description: "Main theme of the poem",
                },
                mood: {
                  type: "string",
                  description:
                    "Mood of the poem (happy, sad, romantic, peaceful)",
                },
                style: {
                  type: "string",
                  description: "Poetry style (free verse, rhyming, lyrical)",
                },
              },
              required: ["title", "poem", "theme", "mood", "style"],
            },
          },
        },
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const parsed = JSON.parse(data.choices[0].message.content);
        setResult(parsed);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="bg-purple-500 p-8 rounded-2xl w-full max-w-3xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-4 text-white">
           AI Poetry Writer
        </h1>

        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter poem topic..."
          className="w-full h-28 p-4 border rounded-xl mb-4 text-gray-700 font-bold"
        />

        <button
          onClick={generatePoem}
          className="w-full py-3 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl font-semibold"
        >
          Generate Poem
        </button>

        {isLoading && (
          <p className="text-center mt-4 text-white animate-pulse">
            Writing your poem...
          </p>
        )}

        {result && (
          <div className="mt-6 space-y-4 bg-white p-6 rounded-xl text-gray-600">
            <div>
              <h2 className="font-bold text-xl text-purple-700">
                {result.title}
              </h2>
            </div>

            <div>
              <h3 className="font-semibold text-indigo-600">Poem</h3>
              <pre className="whitespace-pre-wrap font-serif">
                {result.poem}
              </pre>
            </div>

            <div>
              <h3 className="font-semibold text-green-600">Theme</h3>
              <p>{result.theme}</p>
            </div>

            <div>
              <h3 className="font-semibold text-pink-600">Mood</h3>
              <p>{result.mood}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
