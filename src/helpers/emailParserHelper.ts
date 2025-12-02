export const extractMeetingLink = (text: string): string | null => {
  const patterns = [
    /https?:\/\/meet\.google\.com\/[a-z\-]+/i,
    /https?:\/\/zoom\.us\/j\/[\d\?]+/i,
    /https?:\/\/teams\.microsoft\.com\/l\/[^\s]+/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0];
    }
  }

  return null;
};

export const extractCandidateName = (text: string): string | null => {
  const candidatePatterns = [
    /Candidate:\s*([^\n]+)/i,
    /Interview with\s+([^\n]+)/i,
  ];

  for (const pattern of candidatePatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }

  const lines = text.split('\n');
  if (lines.length > 0) {
    return lines[0].trim();
  }

  return null;
};
