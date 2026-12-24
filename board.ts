export type Tile = { x: number; y: number; links: number[] }
export function board(seed: number) {
  const tiles: Tile[] = []
  function node(x: number, y: number) {
    const i = tiles.findIndex((t) => t.x === x && t.y === y)
    return i >= 0 ? i : tiles.push({ x, y, links: [] }) - 1
  }
  function link(a: number, b: number) {
    if (!tiles[a].links.includes(b)) {
      tiles[a].links.push(b)
      tiles[b].links.push(a)
    }
  }
  function line(x: number, y: number, dx: number, dy: number, n: number) {
    let a = node(x, y)
    while (n--) {
      const b = node((x += dx), (y += dy))
      link(a, b)
      a = b
    }
    return a
  }
  node(13, 6)
  for (let i = -1; i <= 1; i++) {
    line(12, 6 + i, 1, 0, 2)
    line(13 + i, 5, 0, 1, 2)
  }
  // Vary the ring's height, radial paths and the two bridge positions.
  const top = 2 + (seed & 1),
    base = 9 + ((seed >> 1) & 1)
  for (const x of [8, 18]) line(x, top, 0, 1, base - top)
  for (const y of [top, base]) line(8, y, 1, 0, 10)
  for (const x of [8, 14]) line(x, 5 + ((seed >> x) % 2), 1, 0, 4)
  const south = 12 + ((seed >> 4) % 3)
  line(12 + ((seed >> 2) % 3), top, 0, 1, 5 - top)
  line(south, 7, 0, 1, base - 7)
  for (const x of [9 + ((seed >> 6) % 2), 16 + ((seed >> 9) % 2)]) line(x, top, 0, 1, base - top)
  const jails: number[] = []
  function lane(x: number, y: number, dx: number, dy: number) {
    let a = node(x, y)
    for (let i = 1; i <= 8; i++) {
      const b = node(x + i * dx, y + i * dy)
      link(a, b)
      a = b
    }
    jails.push(a)
  }
  lane(8, 4, -1, 0)
  lane(18, 4, 1, 0)
  // A diagonal spur ends along the south edge.
  const dir = seed & 8 ? 1 : -1
  lane(south + dir * 2, base, dir * 0.97, 1)
  for (let i = 2; i > 0; i--) {
    const j = (seed >> (11 + i)) % (i + 1)
    ;[jails[i], jails[j]] = [jails[j], jails[i]]
  }
  return { tiles, jails }
}
export function distances(tiles: Tile[], from: number) {
  const d = tiles.map(() => Infinity),
    q = [from]
  d[from] = 0
  for (const i of q)
    for (const j of tiles[i].links)
      if (!Number.isFinite(d[j])) {
        q.push(j)
        d[j] = d[i] + 1
      }
  return d
}
