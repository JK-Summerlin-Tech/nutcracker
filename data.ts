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
  'Midnight Mint': 'Discard to turn the melt clock back one mark. Use when melt is above zero.',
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
  mint,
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
  mint,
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
  range?: number
  bonusClues?: number
  meltOnDefeat?: number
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
  archer: {
    name: 'Hazelnut Archer',
    family: 'Rat',
    hp: 1,
    atk: 9,
    def: 8,
    speed: 2,
    damage: 1,
    range: 3,
  },
  ballerina: {
    name: 'Broken Ballerina',
    family: 'Doll',
    hp: 1,
    atk: 10,
    def: 9,
    speed: 5,
    damage: 1,
    range: 0,
    bonusClues: 1,
  },
  yeti: {
    name: 'Old Man Hoarfrost',
    family: 'Frost',
    hp: 3,
    atk: 12,
    def: 11,
    speed: 2,
    damage: 2,
    unique: true,
    meltOnDefeat: -2,
  },
  maestro: {
    name: 'The Clockwork Maestro',
    family: 'Doll',
    hp: 2,
    atk: 11,
    def: 10,
    speed: 2,
    damage: 1,
    range: 2,
    unique: true,
    bonusClues: 2,
  },
  duke: {
    name: 'Duke of Roquefort',
    family: 'Rat',
    hp: 2,
    atk: 13,
    def: 8,
    speed: 4,
    damage: 1,
    unique: true,
    thief: true,
    bonusClues: 1,
  },
}

// Orders take effect even if there are already ten enemies on the board.
export const enemyOrders: Record<
  string,
  {
    name: string
    text: string
    family?: Kind
    heal?: number
    threats?: number
  }
> = {
  howl: {
    name: 'Howl Across the Valley',
    text: 'Up to three Frost enemies move and attack immediately.',
    family: 'Frost',
  },
  workshop: {
    name: 'The Toymaker’s Workshop',
    text: 'Each damaged Doll recovers 1 HP, up to its starting health.',
    heal: 1,
  },
  snares: {
    name: 'Cheese Rind Snares',
    text: 'The rats lay two new threat tokens on open spaces.',
    threats: 2,
  },
}
export const enemyDeck = [
  ...Object.keys(foes),
  'fencer',
  'wolf',
  'fencer',
  'march',
  'march',
  ...Object.keys(enemyOrders),
]

// Event titles double as saved deck IDs. A unique event is spent when drawn,
// regardless of whether its check succeeds. A missing minimum means no roll.
export type Effect = {
  type:
    'clues' | 'melt' | 'steps' | 'healAll' | 'threat' | 'frost' | 'damage' | 'reward' | 'enemyCard'
  amount: number
}
export const extraEvents: Record<
  string,
  {
    text: string
    unique?: boolean
    minimum?: number
    pass: Effect[]
    fail?: Effect[]
  }
> = {
  'The Last Chime': {
    unique: true,
    text: 'Ring the frozen bell. On 11+ remove 2 melt. Otherwise add 1 melt.',
    minimum: 11,
    pass: [{ type: 'melt', amount: -2 }],
    fail: [{ type: 'melt', amount: 1 }],
  },
  'The Royal Ledger': {
    unique: true,
    text: 'A ledger reveals the smuggling route. Gain 3 clues, then draw an enemy card.',
    pass: [
      { type: 'clues', amount: 3 },
      { type: 'enemyCard', amount: 1 },
    ],
  },
  'Midwinter Feast': {
    unique: true,
    text: 'The villagers set a place for everyone. All heroes recover 2 HP. Draw an item.',
    pass: [
      { type: 'healAll', amount: 2 },
      { type: 'reward', amount: 1 },
    ],
  },
  'The Snowmaker': {
    unique: true,
    text: 'Wind up the snow machine. Two frost tokens appear, along with two threats.',
    pass: [
      { type: 'frost', amount: 2 },
      { type: 'threat', amount: 2 },
    ],
  },
  'Sleigh Run': {
    text: 'On 10+ gain 3 steps on this move. Otherwise lose up to 2 remaining steps.',
    minimum: 10,
    pass: [{ type: 'steps', amount: 3 }],
    fail: [{ type: 'steps', amount: -2 }],
  },
  'Tin Soldier Ambush': {
    text: 'On 12+ seize a clue. Otherwise lose 1 HP. Jail here is the Lost Doll Desert.',
    minimum: 12,
    pass: [{ type: 'clues', amount: 1 }],
    fail: [{ type: 'damage', amount: 1 }],
  },
  'The Lamplighter': {
    text: 'On 9+ every hero recovers 1 HP. Otherwise a threat appears in the dark.',
    minimum: 9,
    pass: [{ type: 'healAll', amount: 1 }],
    fail: [{ type: 'threat', amount: 1 }],
  },
  'Counterfeit Key': {
    text: 'On 11+ spot the forgery and draw an item. Otherwise lose 2 clues.',
    minimum: 11,
    pass: [{ type: 'reward', amount: 1 }],
    fail: [{ type: 'clues', amount: -2 }],
  },
  'Cracked Music Box': {
    text: 'On 12+ silence the music and gain 2 clues. Otherwise draw an enemy card.',
    minimum: 12,
    pass: [{ type: 'clues', amount: 2 }],
    fail: [{ type: 'enemyCard', amount: 1 }],
  },
  'The Baker’s Shortcut': {
    text: 'Cut through the warm bakery. Gain 4 steps on this move and add 1 melt.',
    pass: [
      { type: 'steps', amount: 4 },
      { type: 'melt', amount: 1 },
    ],
  },
}
export const events: Record<string, string> = {
  'Thin Ice':
    'Roll your next movement dice. On 3+ draw an item, otherwise lose 1 HP. Jail here is the Rat King’s Dungeon.',
  'Mouse Maid': 'Roll 3d6. On 10+ the maid brings a gift and a clue.',
  'Sugar Trail': 'Gain a clue. A new threat appears.',
  'Cold Snap': 'Roll 3d6. Below 11 lose 1 HP. Jail here is the Frozen Forest.',
  'Toy Trap': 'Roll 3d6. Below 10 go directly to the Lost Doll Desert.',
  'Lost Tracks': 'Lose one clue.',
  ...Object.fromEntries(Object.entries(extraEvents).map(([name, card]) => [name, card.text])),
}
export const weather: Record<string, [number, string]> = {
  Snowfall: [1, 'Gentle snow. No change to rolls.'],
  'Heat Wave': [2, 'The clock advances twice.'],
  'Belligerent Blizzard': [0, 'Movement −2. Enemy attack +2.'],
  'Winter Patrol': [1, 'Enemy attack +2.'],
}
