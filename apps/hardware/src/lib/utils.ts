export const cn = (...v: (string | false | null | undefined)[]) => v.filter(Boolean).join(' ')

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
