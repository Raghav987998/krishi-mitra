export const API_BASE_URL =
  "https://superindependent-jewel-nonrelated.ngrok-free.dev";

export type DetectDiseaseResponse = {
  disease?: string;
  prediction?: string;
  class?: string;
  label?: string;
  confidence?: number | string;
  remedy?: string;
  treatment?: string;
  advisory?: string;
  solution?: string;
  precautions?: string[];
  recommendations?: string[];
  message?: string;
  warning?: string;
  prevention?: string;
  risk_level?: string;
  crop_age?: string;
  irrigation?: string;
  field_id?: string;
  [key: string]: any;
};

export async function detectDisease(
  imageUri: string
): Promise<DetectDiseaseResponse> {
  if (!imageUri) {
    throw new Error("Image URI is missing.");
  }

  const formData = new FormData();

  formData.append("image", {
    uri: imageUri,
    name: "crop.jpg",
    type: "image/jpeg",
  } as any);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      body: formData,
    });
  } catch (error) {
    throw new Error("Unable to connect to backend. Check API URL and network.");
  }

  const rawText = await response.text();

  let data: DetectDiseaseResponse | any = {};
  try {
    data = rawText ? JSON.parse(rawText) : {};
  } catch {
    data = { message: rawText };
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
        data?.message ||
        `Prediction request failed (${response.status})`
    );
  }

  return data;
}