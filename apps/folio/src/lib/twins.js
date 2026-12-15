import { client } from './client.js'

export const TWINS = client().read('twins') ?? []
