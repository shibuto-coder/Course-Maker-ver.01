export function calculateTime(distance: number, speed: number): number {
  return Math.round((distance / speed) * 60); // 分単位
}
