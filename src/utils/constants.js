// Valores fixos do Vésper, todos num lugar só.
// Para mudar um endereço de API, um limite ou uma chave, basta mudar aqui.

// Endereços das APIs
export const HOLIDAYS_API_URL = 'https://date.nager.at/api/v3'
export const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search'
export const FORECAST_API_URL = 'https://api.open-meteo.com/v1/forecast'
export const CNPJ_API_URL = 'https://brasilapi.com.br/api/cnpj/v1'
export const REQUEST_TIMEOUT_MS = 10000

// Sugestões de cidade no Clima
export const CITY_SUGGESTIONS = 5
export const SUGGEST_DELAY_MS = 300

// Chaves do localStorage
export const BUSINESS_STORAGE_KEY = 'vesper-business'
export const TEAM_STORAGE_KEY = 'vesper-team'
export const SUPPLIERS_STORAGE_KEY = 'vesper-suppliers'
export const OWN_HOLIDAYS_STORAGE_KEY = 'vesper-own-holidays'
export const COUNTRIES_STORAGE_KEY = 'vesper-countries'
export const NEWS_STORAGE_KEY = 'vesper-news'
export const THEME_STORAGE_KEY = 'vesper-theme' // também está em public/theme.js

// Cópia dos dados (backup)
export const BACKUP_APP = 'vesper'
export const BACKUP_VERSION = 1

// Padrões
export const DEFAULT_COUNTRY = 'BR'
export const DEFAULT_CITY = 'São Paulo'
export const DEFAULT_STATE = 'SP'

// Limites das dicas do clima
export const RAIN_LIMIT = 60
export const HOT_LIMIT = 30
export const COLD_LIMIT = 15

// Quantas datas aparecem por vez na visão Ano
export const CARDS_PER_PAGE = 3

// Tamanho máximo dos arquivos enviados (planilha e cópia dos dados): 1 MB
export const MAX_FILE_SIZE = 1024 * 1024

export const MS_PER_DAY = 24 * 60 * 60 * 1000

// Links do Alva: preencher só no lançamento (vazios, o convite não aparece no site)
export const ALVA_FEEDBACK_URL = ''
export const ALVA_URL = ''
