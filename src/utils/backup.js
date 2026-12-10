// Cópia de segurança: junta tudo o que o Vésper guarda no navegador num arquivo .json
// e lê esse arquivo de volta (para trocar de aparelho ou depois de limpar o navegador).
import { businessTypes, defaultBusiness, loadBusiness } from './business.js'
import { loadTeam } from './team.js'
import { loadSuppliers } from './suppliers.js'
import { countries } from './countries.js'
import { BACKUP_APP, BACKUP_VERSION } from './constants.js'


export function downloadBackup() {
  const data = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    business: loadBusiness(),
    team: loadTeam(),
    suppliers: loadSuppliers(),
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `vesper-copia-${data.exportedAt.slice(0, 10)}.json`
  link.click()
  URL.revokeObjectURL(url)
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const isTime = (value) => typeof value === 'string' && /^\d{2}:\d{2}$/.test(value)

// Confere campo por campo: o arquivo pode ter sido editado ou ser de outro site.
// Devolve { business, team, suppliers } ou lança erro se não for uma cópia do Vésper.
export function parseBackup(json) {
  let data
  try {
    data = JSON.parse(json)
  } catch {
    throw new Error('invalid')
  }
  if (!data || data.app !== BACKUP_APP) throw new Error('invalid')

  const saved = data.business ?? {}
  const business = {
    name: text(saved.name, 60),
    type: businessTypes.some((item) => item.value === saved.type) ? saved.type : defaultBusiness.type,
    countryCode: countries.some((item) => item.code === saved.countryCode)
      ? saved.countryCode
      : defaultBusiness.countryCode,
    city: text(saved.city, 60),
    opensAt: isTime(saved.opensAt) ? saved.opensAt : defaultBusiness.opensAt,
    closesAt: isTime(saved.closesAt) ? saved.closesAt : defaultBusiness.closesAt,
  }

  const team = (Array.isArray(data.team) ? data.team : [])
    .map((person) => ({
      name: text(person?.name, 40),
      day: Number(person?.day),
      month: Number(person?.month),
    }))
    .filter(
      (person) =>
        person.name &&
        Number.isInteger(person.day) &&
        Number.isInteger(person.month) &&
        person.month >= 1 &&
        person.month <= 12 &&
        person.day >= 1 &&
        person.day <= 31,
    )
    .map((person) => ({ id: `${person.name}-${person.day}-${person.month}`, ...person }))

  const suppliers = (Array.isArray(data.suppliers) ? data.suppliers : [])
    .map((item) => ({
      cnpj: text(item?.cnpj, 18),
      name: text(item?.name, 120),
      isActive: item?.isActive === true,
      status: text(item?.status, 40),
    }))
    .filter((item) => /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(item.cnpj) && item.name)

  return { business, team, suppliers }
}
