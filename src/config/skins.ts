import type { Avatar, Skin } from '../../shared/types.ts'

export interface SkinInfo {
  skin: Skin
  avatar: Avatar
  label: string
  /** Sprite shown in the picker. */
  pickSprite: string
  /** Sprite shown while playing. */
  playSprite: string
  paid: boolean
}

export const SKINS: Record<Skin, SkinInfo> = {
  'bird-pink': { skin: 'bird-pink', avatar: 'bird', label: 'Pink bird', pickSprite: '/icons/bird-pink.png', playSprite: '/icons/bird-pink-fly.png', paid: false },
  'bird-blue': { skin: 'bird-blue', avatar: 'bird', label: 'Blue bird', pickSprite: '/icons/bird-blue.png', playSprite: '/icons/bird-blue-fly.png', paid: true },
  'car-pink': { skin: 'car-pink', avatar: 'car', label: 'Pink car', pickSprite: '/icons/car-pink.png', playSprite: '/icons/car-pink.png', paid: false },
  'car-blue': { skin: 'car-blue', avatar: 'car', label: 'Blue car', pickSprite: '/icons/car-blue.png', playSprite: '/icons/car-blue.png', paid: true },
}

export const SCENERY = {
  treeRound: '/icons/tree-round.png',
  treePine: '/icons/tree-pine.png',
  trafficLight: '/icons/traffic-light.png',
} as const

/** PlayWhiz wordmark (trimmed from assets/PlayWhiz.png); width/height avoid layout shift. */
export const LOGO = { src: '/icons/logo-playwhiz.png', width: 900, height: 238 } as const
export const LEADERBOARD_BADGE = { src: '/icons/leaderboard-badge.png', width: 316, height: 512 } as const
