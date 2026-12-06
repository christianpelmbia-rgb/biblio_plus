import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { readStoredArray } from './storage'

const KEY = 'biblio:reservations'

export const useReservationsStore = defineStore('reservations', () => {
  const items = ref(
    readStoredArray(
      KEY,
      (item) => item !== null && typeof item === 'object' && Number.isInteger(item.bookId)
    )
  )

  const count = computed(() => items.value.length)

  function save() {
    localStorage.setItem(KEY, JSON.stringify(items.value))
  }

  function add(reservation) {
    items.value.push({
      ...reservation,
      date: new Date().toISOString(),
    })
    save()
  }

  function remove(bookId) {
    items.value = items.value.filter((r) => r.bookId !== bookId)
    save()
  }

  function has(bookId) {
    return items.value.some((r) => r.bookId === bookId)
  }

  return { items, count, add, remove, has }
})
