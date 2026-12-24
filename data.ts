export const colors = [
  '#cc3b50',
  '#147b89',
  '#7352ae',
  '#d47416',
  '#3064b1',
  '#549136',
  '#bd448c',
  '#8b472b',
  '#475568',
  '#168750',
  '#bf9620',
  '#452f56',
]
export const places = ['Frozen Forest', 'Rat King’s Dungeon', 'Lost Doll Desert']
export const items: Record<string, string> = {
  'Krakatuk Nut':
    'Break the frozen curse on Princess Petunia. Bring this nut to the palace with the key.',
  'Palace Key': 'Unlock the palace with the nut present. Keep this in a hero’s hand.',
  'Chocolate Bonbon': 'Heal 1 HP at range 1.',
  'Curing Candy Cane': 'Heal 1 HP anywhere.',
  'Soothing Stollen': 'Heal 2 HP at range 1.',
  'Tactical Taffy': 'Add 4 steps to your current move.',
  'Candy Cane Cuirass': 'Discard on a fatal hit to stay here with 3 HP.',
  'Peppermint Buckler': 'Discard to prevent 1 damage.',
  'Velvet Cake Vest': 'Discard to block all damage from a hit.',
  'Licorice Boots': 'While carried, add 2 to each movement roll.',
  'Macaron Musket': 'Spend one action to attack at range 4 with +3.',
  'Macaron Cannon': 'Spend one action to attack at range 4 with +5 and 2 damage.',
  'Sugar Rush Stick': 'Restore one action, up to three.',
  'Trading Turtle-Dove': 'Give one other item to a hero anywhere.',
  'Sugarglass Wings':
    'Ignore tokens and blockers for the rest of this move. Use before the first step or during movement.',
}
export const [
  nut,
  key,
  bonbon,
  cane,
  bread,
  taffy,
  armor,
  buckler,
  vest,
  boots,
  musket,
  cannon,
  sugar,
  dove,
  wings,
] = Object.keys(items)
export const quests = [nut, key],
  guards = [armor, buckler, vest]
export const itemDeck = [
  bonbon,
  bonbon,
  cane,
  bread,
  taffy,
  taffy,
  armor,
  buckler,
  buckler,
  vest,
  boots,
  musket,
  musket,
  cannon,
  sugar,
  dove,
  wings,
]
export type Kind = 'Rat' | 'Doll' | 'Frost'
type Definition = {
  name: string
  family: Kind
  hp: number
  atk: number
  def: number
  speed: number
  damage: number
  unique?: boolean
  thief?: boolean
}
export const foes: Record<string, Definition> = {
  fencer: { name: 'Rat Fencer', family: 'Rat', hp: 1, atk: 8, def: 7, speed: 6, damage: 1 },
  phalanx: { name: 'Rat Phalanx', family: 'Rat', hp: 1, atk: 9, def: 8, speed: 2, damage: 1 },
  queen: {
    name: 'Mouserinks the Rat Queen',
    family: 'Rat',
    hp: 5,
    atk: 6,
    def: 9,
    speed: 3,
    damage: 1,
    unique: true,
  },
  king: {
    name: 'Rat King',
    family: 'Rat',
    hp: 3,
    atk: 14,
    def: 13,
    speed: 4,
    damage: 2,
    unique: true,
  },
  bandit: {
    name: 'Butterscotch Bandit',
    family: 'Rat',
    hp: 1,
    atk: 12,
    def: 8,
    speed: 6,
    damage: 1,
    thief: true,
  },
  puppet: {
    name: 'Pierrot Puppet',
    family: 'Doll',
    hp: 1,
    atk: 10,
    def: 9,
    speed: 4,
    damage: 1,
    thief: true,
  },
  bones: {
    name: 'Skeleton Nutcracker',
    family: 'Doll',
    hp: 2,
    atk: 14,
    def: 10,
    speed: 2,
    damage: 2,
  },
  golem: { name: 'Gumdrop Golem', family: 'Doll', hp: 2, atk: 11, def: 9, speed: 2, damage: 1 },
  jaw: { name: 'Jolly Jawbreaker', family: 'Doll', hp: 1, atk: 11, def: 8, speed: 3, damage: 1 },
  gnome: { name: 'Woodcutter Gnome', family: 'Frost', hp: 1, atk: 10, def: 8, speed: 3, damage: 1 },
  bear: { name: 'Polar Bear', family: 'Frost', hp: 2, atk: 12, def: 10, speed: 3, damage: 2 },
  wolf: { name: 'Arctic Wolf', family: 'Frost', hp: 1, atk: 9, def: 8, speed: 5, damage: 1 },
}
export const enemyDeck = [...Object.keys(foes), 'fencer', 'wolf', 'fencer', 'march', 'march']
export const events: Record<string, string> = {
  'Thin Ice':
    'Roll your next movement dice. On 3+ draw an item, otherwise lose 1 HP. Jail here is the Rat King’s Dungeon.',
  'Mouse Maid': 'Roll 3d6. On 10+ the maid brings a gift and a clue.',
  'Sugar Trail': 'Gain a clue. A new threat appears.',
  'Cold Snap': 'Roll 3d6. Below 11 lose 1 HP. Jail here is the Frozen Forest.',
  'Toy Trap': 'Roll 3d6. Below 10 go directly to the Lost Doll Desert.',
  'Lost Tracks': 'Lose one clue.',
}
export const weather: Record<string, [number, string]> = {
  Snowfall: [1, 'Gentle snow. No change to rolls.'],
  'Heat Wave': [2, 'The clock advances twice.'],
  'Belligerent Blizzard': [0, 'Movement −2. Enemy attack +2.'],
  'Winter Patrol': [1, 'Enemy attack +2.'],
}
