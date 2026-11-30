export function readStoredArray(key, isValidItem = () => true) {
  let value

  try {
    const stored = localStorage.getItem(key)
    if (stored === null) return []
    value = JSON.parse(stored)
  } catch (error) {
    console.error(`Impossible de lire les données enregistrées (« ${key} »).`, error)
    return []
  }

  if (!Array.isArray(value)) {
    console.error(`Les données enregistrées (« ${key} ») ne sont pas une liste.`)
    return []
  }

  const validItems = value.filter(isValidItem)
  if (validItems.length !== value.length) {
    console.error(`Certaines données enregistrées (« ${key} ») sont invalides et ont été ignorées.`)
  }

  return validItems
}
