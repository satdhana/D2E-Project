// Ikon paw, tekstur background, dan placeholder foto (jarang perlu diubah)
export const P = '<ellipse cy="8" rx="13" ry="11"/><ellipse cx="-14" cy="-8" rx="5" ry="7"/><ellipse cx="-5" cy="-16" rx="5" ry="7"/><ellipse cx="6" cy="-16" rx="5" ry="7"/><ellipse cx="15" cy="-8" rx="5" ry="7"/>'
export const pawSVG = (x = '') => `<svg viewBox="-20 -22 40 40" fill="currentColor" ${x}>${P}</svg>`
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`
const NS = 'xmlns="http://www.w3.org/2000/svg"'
export function installPawTexture() {
  const st = document.documentElement.style
  st.setProperty('--pawone', uri(`<svg ${NS} viewBox="-20 -22 40 40">${P}</svg>`))
  st.setProperty('--pawmask', uri(`<svg ${NS} width="260" height="260" viewBox="0 0 260 260"><g transform="translate(55 70) rotate(-22) scale(1.1)">${P}</g><g transform="translate(180 130) rotate(24) scale(1.1)">${P}</g><g transform="translate(90 215) rotate(-8) scale(1.1)">${P}</g></svg>`))
}
export const phColors = ['#C7E0F3', '#E8B86D', '#F2D4C2', '#D8E6C3']
export const phSyms = ['♑', '♍', '♉', '☁']
export const ph = (i) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${phColors[i % 4]}"/><text x="200" y="165" font-size="90" text-anchor="middle" fill="#2A1C0E" opacity=".35" font-family="sans-serif">${phSyms[i % 4]}</text></svg>`)
