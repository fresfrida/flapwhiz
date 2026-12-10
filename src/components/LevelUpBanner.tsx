/** Short banner when the level goes up. */
export function LevelUpBanner({ level }: { level: number }) {
  return <div className="levelup" role="status">Level {level}! Faster!</div>
}
