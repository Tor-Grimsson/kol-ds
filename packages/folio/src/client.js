let current = null
let lib = null
export const setLibrary = (l) => { lib = l }
export const library = () => lib
export const setClient = (c) => { current = c }
export const client = () => current
