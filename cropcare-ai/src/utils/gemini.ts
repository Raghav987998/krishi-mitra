export async function getGeminiAdvisory(disease: string) {
  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=YOUR_API_KEY",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Crop disease is ${disease}. Suggest simple spray treatment for farmer in short.`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No advice available";

    return text;
  } catch (error) {
    return "Error getting AI advice";
  }
}