export const clamp = (n: number, min: number, max: number) => 
  Math.max(min, Math.min(max, n));

export const randInt = (min = 0, max = 99) => 
  Math.floor(Math.random() * (max - min + 1)) + min;
