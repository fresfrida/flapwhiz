export type Avatar = 'bird' | 'car'
export type Skin = 'bird-pink' | 'bird-blue' | 'car-pink' | 'car-blue'
export type Topic = 'multiplication' | 'division'

export interface Question {
  text: string
  answer: number
  choices: [number, number, number, number]
}

export interface GameSettings {
  avatar: Avatar
  skin: Skin
  topic: Topic
  table: number
}

export interface RunResult {
  settings: GameSettings
  score: number
}
