export type Member = { id: string; name: string; role: string };

export function queryMembers(all: Member[], q: string, sort: string, page: number, size = 5) {
  const key = sort === "role" ? "role" : "name";
  const found = all.filter((m) => m.name.toLowerCase().includes(q.trim().toLowerCase())).sort((a, b) => a[key].localeCompare(b[key]));
  const pages = Math.max(1, Math.ceil(found.length / size));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pages);
  return { rows: found.slice((current - 1) * size, current * size), pages, page: current };
}
