export function classifyGesture(points) {
  if (!Array.isArray(points) || points.length < 3) return { gesture: 'Insufficient Data', confidence: 0, dx: 0, dy: 0 };
  const first = points[0], last = points[points.length - 1];
  const dx = last.x - first.x, dy = last.y - first.y;
  const dist = Math.hypot(dx, dy);
  let pathLen = 0;
  for (let i = 1; i < points.length; i++) pathLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
  if (pathLen < 22) return { gesture: 'Dwell Hold', confidence: 0.9, dx: Math.round(dx), dy: Math.round(dy) };
  if (dist < pathLen * 0.35 && pathLen > 120) return { gesture: 'Circle / Orbit', confidence: 0.86, dx: Math.round(dx), dy: Math.round(dy) };
  if (Math.abs(dx) >= Math.abs(dy)) {
    return { gesture: dx > 0 ? 'Swipe Right' : 'Swipe Left', confidence: Number(Math.min(0.98, Math.abs(dx) / Math.max(1, pathLen)).toFixed(2)), dx: Math.round(dx), dy: Math.round(dy) };
  }
  return { gesture: dy > 0 ? 'Swipe Down' : 'Swipe Up', confidence: Number(Math.min(0.98, Math.abs(dy) / Math.max(1, pathLen)).toFixed(2)), dx: Math.round(dx), dy: Math.round(dy) };
}