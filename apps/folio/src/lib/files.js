import { client } from './client.js'

export const glob = (re) => Object.fromEntries(Object.entries(client().list()).filter(([path]) => re.test(path)))
