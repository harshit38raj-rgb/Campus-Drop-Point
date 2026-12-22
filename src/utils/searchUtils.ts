export const SYNONYM_MAP: Record<string, string[]> = {
  biryani: ['biryani', 'briyani', 'biriyani', 'dum biryani', 'pulao'],
  paneer: ['paneer', 'panner', 'cottage cheese', 'lababdar', 'tikka'],
  dosa: ['dosa', 'dosai', 'masala dosa', 'idli', 'tiffin'],
  chole: ['chole', 'chhole', 'chola', 'bhature', 'chickpea'],
  noodles: ['noodles', 'hakka', 'chowmein', 'pasta', 'maggi'],
  roll: ['roll', 'kathi roll', 'wrap', 'shawarma'],
  burger: ['burger', 'patty', 'bun'],
  pizza: ['pizza', 'margherita', 'slice'],
};

export const normalizeSearchQuery = (query: string): string => {
  let q = query.trim().toLowerCase();
  for (const [canonical, variants] of Object.entries(SYNONYM_MAP)) {
    for (const variant of variants) {
      if (q.includes(variant)) {
        // Expand query or include canonical
        q = `${q} ${canonical}`;
      }
    }
  }
  return q;
};

export const matchMealSearch = (meal: { title: string; restaurantName: string; category: string; description?: string; ingredients?: string[]; cuisine?: string }, rawQuery: string): boolean => {
  if (!rawQuery.trim()) return true;
  const normalized = normalizeSearchQuery(rawQuery);
  const terms = normalized.split(/\s+/).filter(Boolean);

  const searchableText = [
    meal.title,
    meal.restaurantName,
    meal.category,
    meal.description || '',
    ...(meal.ingredients || []),
    meal.cuisine || '',
  ].join(' ').toLowerCase();

  // All terms must match (AND logic)
  return terms.every((term) => searchableText.includes(term));
};
