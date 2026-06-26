export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ');
}

export function formatNumber(value: number) {
  return value.toLocaleString('id-ID');
}
