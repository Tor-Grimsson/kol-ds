/* record's eager glob calls, over the client's list: the library's text files whose path matches */
import { client } from './client.js'

export const glob = (re) => Object.fromEntries(Object.entries(client().list()).filter(([path]) => re.test(path)))
