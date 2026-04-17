const PHONE = '919850759430'
const BASE  = `https://wa.me/${PHONE}`
const msg   = text => `${BASE}?text=${encodeURIComponent(text)}`

export const WA_GENERAL  = msg('Hi Chetan ji, I want a free consultation.')
export const WA_CONSULT  = msg('Hi Chetan ji, I want a free consultation on mutual fund investments.')
export const WA_INVEST   = msg('Hi Chetan ji, I want to start investing today.')
export const WA_SIP      = msg('Hi Chetan ji, I want to start a SIP.')
export const WA_LUMPSUM  = msg('Hi Chetan ji, I want to do a Lumpsum investment.')
export const WA_RETIRE   = msg('Hi Chetan ji, I need help with retirement planning.')
export const WA_TAX      = msg('Hi Chetan ji, I want to save tax via ELSS.')
export const WA_REVIEW   = msg('Hi Chetan ji, I want a portfolio review.')
export const WA_SWP      = msg('Hi Chetan ji, I want to know more about SWP (Systematic Withdrawal Plan).')
export const WA_ABOUT    = msg('Hi Chetan ji, I want to know more about your services.')
export const WA_MF       = msg('Hi Chetan ji, I want to start investing in Mutual Funds. Please guide me.')
export const WA_START    = msg('Hi Chetan ji, I want to start investing. Please guide me.')
export const WA_NAVBAR   = msg('Hi Chetan ji, I want a free consultation on mutual fund investments.')
export const WA_FLOAT    = msg('Hi Chetan ji, I want to know more about Mutual Fund investments.')
export const WA_SERVICES = `${BASE}?text=Hi%20Chetan%20ji%2C%20I%20want%20to%20enquire%20about%20`
