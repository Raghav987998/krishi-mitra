// src/utils/advisory.ts

export const getAdvisory = (disease: string): string => {
  const map: Record<string, string> = {
    rust: "Spray Mancozeb 2g per litre of water.",
    blight: "Use Copper Oxychloride spray.",
    mildew: "Apply Sulphur fungicide.",
    leafspot: "Spray Carbendazim.",
    aphids: "Use Neem oil spray.",
  };

  return (
    map[disease.toLowerCase()] ||
    "Consult agriculture expert for proper treatment."
  );
};