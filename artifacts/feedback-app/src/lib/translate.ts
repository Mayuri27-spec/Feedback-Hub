/**
 * Translate text to English using the MyMemory free API.
 * Falls back to the original text if translation fails.
 */
export async function translateToEnglish(text: string, sourceLangCode: string): Promise<string> {
  if (sourceLangCode === "en" || !text.trim()) return text;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLangCode}|en`;
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return text;
    const json = (await res.json()) as {
      responseStatus: number;
      responseData?: { translatedText?: string };
    };
    if (json.responseStatus === 200 && json.responseData?.translatedText) {
      return json.responseData.translatedText;
    }
    return text;
  } catch {
    return text;
  }
}
