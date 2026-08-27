/**
 * Simple top-3 recommendation engine for MVP.
 * Inputs:
 *  - mode: "cook" or "order"
 *  - category: string
 *  - budget: number (local currency)
 *  - people: number
 *  - dietary: array
 *  - ingredients: array
 *  - location: { lat, lng } optional for order
 *
 * This uses Prisma to query dishes or menu items and applies a scoring function.
 */
import prisma from "./db";

function scoreCandidate(candidate, opts) {
  // candidate fields vary: dish vs menuItem
  let score = 0;
  // 1. Category match (strong)
  if (candidate.category && opts.category && candidate.category.toLowerCase() === opts.category.toLowerCase()) score += 30;
  // 2. Budget compatibility: closer to budget adds score, avoid > budget
  if (opts.budget) {
    const price = candidate.estimatedCost || candidate.price || 0;
    if (price <= opts.budget) score += 25;
    else {
      // penalize overbudget
      const pct = (price - opts.budget) / opts.budget;
      score -= Math.min(20, pct * 40);
    }
  }
  // 3. Servings/people alignment
  const servings = candidate.servings || 1;
  if (Math.abs(servings - opts.people) <= 1) score += 10;
  // 4. Dietary compatibility (strict)
  if (opts.dietary && opts.dietary.length) {
    const conflicts = (candidate.dietaryTags || []).filter(t => opts.dietary.includes(t));
    if (conflicts.length !== 0) score -= 1000; // exclude
  }
  // 5. User preference / popularity
  if (candidate.popularity) score += Math.min(15, candidate.popularity * 0.2);
  if (candidate.rating) score += Math.min(20, candidate.rating * 4);
  // 6. Time weight (for cook)
  if (opts.time && candidate.totalTime) {
    if (candidate.totalTime <= opts.time) score += 10;
    else score -= 5;
  }
  return score;
}

export async function getRecommendations(opts = {}) {
  // Basic sanitization
  const mode = opts.mode || "cook";
  const category = opts.category || null;
  const budget = Number(opts.budget || 0);
  const people = Number(opts.people || 1);
  // For cook -> query dishes
  if (mode === "cook") {
    const dishes = await prisma.dish.findMany({
      where: { AND: [{ category: category ? category : undefined }] },
    });
    const scored = dishes.map(d => ({ item: d, score: scoreCandidate(d, { category, budget, people, dietary: opts.dietary || [], time: opts.time }) }));
    const filtered = scored.filter(s => s.score > -500); // drop dietary conflicts
    filtered.sort((a,b)=>b.score-a.score);
    const top = filtered.slice(0,3).map(s => {
      const d = s.item;
      return {
        id: d.id,
        type: "dish",
        title: d.name,
        cuisine: d.cuisine,
        estimatedCost: d.costEstimate,
        estimatedTotal: d.costEstimate,
        servings: d.servings,
        totalTime: d.totalTime,
        reason: `Category match: ${category || "any"}. Score ${Math.round(s.score)}`,
        score: s.score,
      };
    });
    return top;
  } else {
    // order -> find menu items from restaurants matching category
    const items = await prisma.menuItem.findMany({
      where: { AND: [{ category: category ? category : undefined }] },
      include: { restaurant: true }
    });
    const scored = items.map(i => ({ item: i, score: scoreCandidate({
      estimatedCost: i.price,
      servings: i.servings,
      dietaryTags: i.dietaryTags,
      popularity: i.popularity,
      rating: i.restaurant?.rating
    }, { category, budget, people, dietary: opts.dietary || [], time: opts.time }) }));
    const filtered = scored.filter(s => s.score > -500);
    filtered.sort((a,b)=>b.score-a.score);
    const top = filtered.slice(0,3).map(s=>{
      const i = s.item;
      return {
        id: i.id,
        type: "menuItem",
        title: i.name,
        cuisine: i.cuisine,
        restaurant: {
          id: i.restaurant.id,
          name: i.restaurant.name,
          rating: i.restaurant.rating,
          distanceKm: null
        },
        estimatedCost: i.price,
        estimatedTotal: i.price + (i.restaurant.deliveryFee || 0),
        reason: `Matches category and budget. Score ${Math.round(s.score)}`,
        score: s.score
      };
    });
    return top;
  }
}

export async function getTop3(opts) {
  return getRecommendations(opts);
}

export default getRecommendations;
