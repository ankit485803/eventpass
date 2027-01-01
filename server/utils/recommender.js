
const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has",
  "he", "in", "is", "it", "its", "of", "on", "that", "the", "to", "was",
  "were", "will", "with", "this", "your", "our", "you", "all", "can", "or",
]);

const tokenize = (text = "") =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));

const computeTF = (tokens) => {
  const counts = {};
  for (const t of tokens) {
    counts[t] = (counts[t] || 0) + 1;
  }
  const total = tokens.length || 1;
  const tf = {};
  for (const [term, count] of Object.entries(counts)) {
    tf[term] = count / total;
  }
  return tf;
};

const computeIDF = (docsTokens) => {
  const df = {};
  const totalDocs = docsTokens.length || 1;
  for (const tokens of docsTokens) {
    const unique = new Set(tokens);
    for (const term of unique) {
      df[term] = (df[term] || 0) + 1;
    }
  }
  const idf = {};
  for (const [term, count] of Object.entries(df)) {
    idf[term] = Math.log((totalDocs + 1) / (count + 1)) + 1;
  }
  return idf;
};

const toTFIDFVector = (tokens, idf) => {
  const tf = computeTF(tokens);
  const vec = {};
  for (const [term, val] of Object.entries(tf)) {
    vec[term] = val * (idf[term] || 1);
  }
  return vec;
};

const cosineSimilarity = (vecA, vecB) => {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [term, valA] of Object.entries(vecA)) {
    normA += valA * valA;
    if (vecB[term]) {
      dot += valA * vecB[term];
    }
  }
  for (const valB of Object.values(vecB)) {
    normB += valB * valB;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
};

const buildEventText = (ev) =>
  `${ev.title || ""} ${ev.category || ""} ${(ev.tags || []).join(" ")} ${ev.description || ""}`;

/**
 * Ranks unbooked published events for a student using TF-IDF + Cosine Similarity.
 * Falls back to popularity (bookedSeats) when the user has no profile signal (cold-start).
 */
const recommendEvents = ({ candidateEvents, userInterests = [], pastBookedEvents = [], limit = 6 }) => {
  if (!candidateEvents.length) return [];

  const profileTextParts = [
    ...(userInterests || []),
    ...pastBookedEvents.map(buildEventText),
  ];
  const profileTokens = tokenize(profileTextParts.join(" "));

  // Cold-start fallback: no interests and no past bookings
  if (profileTokens.length === 0) {
    return [...candidateEvents]
      .sort((a, b) => (b.bookedSeats || 0) - (a.bookedSeats || 0))
      .slice(0, limit)
      .map((ev) => ({
        ...ev.toObject(),
        matchScore: null,
        recommendationType: "popular",
      }));
  }

  const eventDocsTokens = candidateEvents.map((ev) => tokenize(buildEventText(ev)));
  const idf = computeIDF([...eventDocsTokens, profileTokens]);
  const userVec = toTFIDFVector(profileTokens, idf);

  const scored = candidateEvents.map((ev, idx) => {
    const evVec = toTFIDFVector(eventDocsTokens[idx], idf);
    const score = cosineSimilarity(userVec, evVec);
    return {
      ...ev.toObject(),
      matchScore: Number((score * 100).toFixed(1)),
      recommendationType: score > 0 ? "personalized" : "popular",
    };
  });

  const hasPersonalized = scored.some((item) => item.matchScore > 0);
  if (!hasPersonalized) {
    return scored
      .sort((a, b) => (b.bookedSeats || 0) - (a.bookedSeats || 0))
      .slice(0, limit)
      .map((item) => ({ ...item, recommendationType: "popular" }));
  }

  return scored
    .sort((a, b) => b.matchScore - a.matchScore || (b.bookedSeats || 0) - (a.bookedSeats || 0))
    .slice(0, limit);
};

module.exports = { recommendEvents };
