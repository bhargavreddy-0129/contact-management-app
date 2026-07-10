import { configureStore } from '@reduxjs/toolkit'
import contactsReducer from './contactsSlice'

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
  },
})

store.subscribe(() => {
  const { list } = store.getState().contacts
  localStorage.setItem('contacts', JSON.stringify(list))
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
