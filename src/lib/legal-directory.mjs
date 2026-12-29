// The old /blog index pooled unrelated practices. Keep article URLs intact,
// but send list navigation back to the relevant curated collection.
export const directoryPath = '/legal-information'
const protect = 'https://rohandlee-protect.com' + directoryPath
const finance = 'https://rohandlee-finance.com' + directoryPath
const justice = 'https://rohandlee-justice.com' + directoryPath
const general = 'https://rohandlee-defense.com' + directoryPath

export function legalDirectory(source = '', category = '') {
  let path = source.split(/[?#]/, 1)[0]
  try { path = decodeURIComponent(path) } catch { /* Unrecognised paths use the directory. */ }
  if (/^\/centers\/(sexual-crime|stalking|digital-crime)(\/|$)/.test(path)) return protect
  if (/^\/centers\/(financial-fraud|property-crime|asset-recovery|lease-deposit|real-estate)(\/|$)/.test(path)) return finance
  if (/^\/centers\/(general-crime|physical-crime|school-violence|procedures|damages|domestic-violence-divorce)(\/|$)/.test(path)) return justice
  if (/^\/(civil|defense|collection|family|crypto)(\/|$)/.test(path)) return general
  // Published articles linked by the Naver drafts may live on the original domain.
  if (path.startsWith('/blog/')) {
    const slug = path.slice(6)
    if (/^(illegal-filming-victim-|sexual-crime-victim-|stalking-lawyer-|데이트폭력-|지하철-지하도-성추행-피해-)/.test(slug)) return protect
    if (/^(fraud-damage-recovery$|fraudulent-transfer-revocation-suit$|rug-pull-victim-|공갈-협박-피해-|전세-사기꾼-)/.test(slug)) return finance
    if (/^(d\d\d-|emergency-arrest-|detention-|debt-collection-|b2b-receivables-|certified-letter-debt-|court-property-inquiry$|debtor-unreachable-|child-support-enforcement$|unpaid-construction-|wage-arrears-)/.test(slug)) return general
  }
  if (/^(형사사건|형사대응|구속|구치소|민사|가사|채권추심|이혼|상속|가상자산)/.test(category)) return general
  if (/성범죄|성폭력|스토킹|교제폭력|불법촬영/.test(category)) return protect
  if (/금융사기|금융범죄|재산범죄|전세사기|투자사기|사기 피해/.test(category)) return finance
  if (/학교폭력|신체범죄|종합범죄|폭행 피해|협박 피해/.test(category)) return justice
  return directoryPath
}

export function oldListTarget(href, source = '') {
  if (!/^(?:https?:\/\/(?:www\.)?lawfirmrohandlee\.com)?\/blog\/?(?:$|[?#])/i.test(href)) return null
  const category = new URL(href, 'https://lawfirmrohandlee.com').searchParams.get('category')
  return legalDirectory(source, category || '')
}
