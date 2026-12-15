export const pct = (n, d) => (d ? ((n / d) * 100).toFixed(2) + '%' : 'N/A');
export const num = (v, dp = 2) => (v == null || Number.isNaN(Number(v)) ? 'N/A' : Number(v).toFixed(dp));
export const statusClass = (s) => {
  const t = String(s || '');
  if (t.startsWith('EXCEPTION')) return 'exc';
  if (t.startsWith('INSUFFICIENT') || t.startsWith('NOT ') || t.startsWith('BLOCKED')) return 'ins';
  if (t.startsWith('INVESTIGATE')) return 'warn';
  return 'ok';
};
export const dimLabel = (snapshot, key) => (snapshot.dimensions.find((d) => d.key === key) || {}).label || key;
export const sourceRef = (snapshot, key) => {
  const d = snapshot.dimensions.find((x) => x.key === key);
  return d ? d : { label: key, arms: {} };
};
