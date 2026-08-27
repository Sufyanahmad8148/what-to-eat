import { getRecommendations } from "../../lib/recommendation";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const body = req.body;
  // Expect: mode, category, budget, people, location, dietary, preferences, ingredients
  const recs = await getRecommendations(body);
  res.json(recs);
}
