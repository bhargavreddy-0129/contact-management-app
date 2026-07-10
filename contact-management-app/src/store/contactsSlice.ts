import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface Contact {
  id: string
  firstName: string
  lastName: string
  mobileNumber: string
  email: string
  company: string
  status: 'active' | 'inactive'
}


interface ContactsState {
  list: Contact[]
}

function loadFromStorage(): Contact[] {
  try {
    const raw = localStorage.getItem('contacts')
    return raw ? (JSON.parse(raw) as Contact[]) : []
  } catch {
    return []
  }
}

const initialState: ContactsState = {
  list: loadFromStorage(),
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact(state, action: PayloadAction<Contact>) {
      state.list.push(action.payload)
    },
    updateContact(state, action: PayloadAction<Contact>) {
      const idx = state.list.findIndex(c => c.id === action.payload.id)
      if (idx !== -1) state.list[idx] = action.payload
    },
    deleteContact(state, action: PayloadAction<string>) {
      state.list = state.list.filter(c => c.id !== action.payload)
    },
  },
})

export const { addContact, updateContact, deleteContact } = contactsSlice.actions
export default contactsSlice.reducer
