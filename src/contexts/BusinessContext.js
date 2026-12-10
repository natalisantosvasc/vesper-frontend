import { createContext } from 'react'
import { defaultBusiness } from '../utils/business.js'

// Dados do "Meu negócio" para qualquer tela que precise deles (ex.: as dicas).
export const BusinessContext = createContext(defaultBusiness)
