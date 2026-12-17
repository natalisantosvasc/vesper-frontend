// Cópia de segurança: junta tudo o que o Vésper guarda no navegador num arquivo .json
// e lê esse arquivo de volta (para trocar de aparelho ou depois de limpar o navegador).
import { cleanBusiness, loadBusiness } from './business.js'
import { cleanTeam, loadTeam } from './team.js'
import { cleanOwnHolidays, loadOwnHolidays } from './ownHolidays.js'
import { cleanSuppliers, loadSuppliers } from './suppliers.js'
import { downloadFile } from './download.js'
import { BACKUP_APP, BACKUP_VERSION } from './constants.js'

export function downloadBackup() {
  const data = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    business: loadBusiness(),
    team: loadTeam(),
    suppliers: loadSuppliers(),
    ownHolidays: loadOwnHolidays(),
  }
  downloadFile(
    `vesper-copia-${data.exportedAt.slice(0, 10)}.json`,
    JSON.stringify(data, null, 2),
    'application/json',
  )
}

// Confere campo por campo: o arquivo pode ter sido editado ou ser de outro site.
// Devolve { business, team, suppliers, ownHolidays } ou lança erro se não for uma cópia do Vésper.
export function parseBackup(json) {
  let data
  try {
    data = JSON.parse(json)
  } catch {
    throw new Error('invalid')
  }
  if (!data || data.app !== BACKUP_APP) throw new Error('invalid')

  return {
    business: cleanBusiness(data.business),
    team: cleanTeam(data.team),
    suppliers: cleanSuppliers(data.suppliers),
    ownHolidays: cleanOwnHolidays(data.ownHolidays),
  }
}
