export function filterItems(items, search, type) {
  const query = search.trim().toLowerCase();
  return items.filter(item => item.name.toLowerCase().includes(query) && (type === 'All' || item.type === type));
}
