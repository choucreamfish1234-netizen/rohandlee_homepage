const CENTERS: Record<string, string> = {
  hub: '종합 피해자 전문센터',
  protect: '성범죄·관계폭력 피해자 전문센터',
  finance: '금융·재산범죄 피해자 전문센터',
  justice: '종합범죄 피해자 전문센터',
  general: '민·형사 종합법률센터',
}
export function centerLabel(value?: unknown): string {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(CENTERS, value) ? CENTERS[value] : ''
}
export function recordedCenter(content?: string | null): string {
  const match = content?.match(/^\[접수센터: ([^\]\r\n]+)\]\n/)
  return match && Object.values(CENTERS).includes(match[1]) ? match[1] : ''
}
