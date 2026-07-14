const dictionaries = {
  ar: () => import('../dictionaries/ar.json').then((m) => m.default),
  en: () => import('../dictionaries/en.json').then((m) => m.default),
}

export const getDictionary = async (locale) => {
  if (!locale || !dictionaries[locale]) return dictionaries.ar()
  return dictionaries[locale]()
}
