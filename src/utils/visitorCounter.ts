export const getVisitorCount = (): number => {
  const BASE_COUNT = 1248;
  const storedCount = localStorage.getItem('portfolio_visitor_count');
  const hasVisited = sessionStorage.getItem('portfolio_visited_session');

  if (!storedCount) {
    localStorage.setItem('portfolio_visitor_count', (BASE_COUNT + 1).toString());
    sessionStorage.setItem('portfolio_visited_session', 'true');
    return BASE_COUNT + 1;
  }

  const currentCount = parseInt(storedCount, 10);
  if (!hasVisited) {
    const updatedCount = currentCount + 1;
    localStorage.setItem('portfolio_visitor_count', updatedCount.toString());
    sessionStorage.setItem('portfolio_visited_session', 'true');
    return updatedCount;
  }

  return currentCount;
};
