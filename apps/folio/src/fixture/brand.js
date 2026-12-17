import { PICTURES } from './pictures.js'

export const BRAND_ASSETS = {
  id: 'brand',
  description: 'The brand book\'s marks and patterns.',
  files: Object.entries(PICTURES).filter(([key]) => key.startsWith('brand/') && key.endsWith('.svg')).map(([key, url]) => ({ key, name: key.split('/').pop(), url })),
}
