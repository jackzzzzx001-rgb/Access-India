import samples from './services.json'
import real from './real-services.json'

// Real (imported) listings replace the sample ones for the same state and category.
const have = new Set(real.map((s) => `${s.state}:${s.cat}`))
export const services = [...real, ...samples.filter((s) => !have.has(`${s.state}:${s.cat}`))]
export const hasRealData = real.length > 0
