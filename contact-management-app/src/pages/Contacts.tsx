import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from '../store/store'
import { addContact, updateContact, deleteContact, type Contact } from '../store/contactsSlice'

type Mode = 'list' | 'add' | 'edit' | 'view'


function ContactForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel,
}: {
  defaultValues: Omit<Contact, 'id'>
  onSubmit: (values: Omit<Contact, 'id'>) => void
  onCancel: () => void
  submitLabel: string
}) {
  const [firstName, setFirstName] = useState(defaultValues.firstName)
  const [lastName, setLastName] = useState(defaultValues.lastName)
  const [mobileNumber, setMobileNumber] = useState(defaultValues.mobileNumber)
  const [email, setEmail] = useState(defaultValues.email)
  const [company, setCompany] = useState(defaultValues.company)
  const [status, setStatus] = useState<'active' | 'inactive'>(defaultValues.status)


  function save(e: React.FormEvent) {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim()) return

    const normalizedMobile = mobileNumber.trim()
    const normalizedEmail = email.trim()
    const normalizedCompany = company.trim()

    onSubmit({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobileNumber: normalizedMobile,
      email: normalizedEmail,
      company: normalizedCompany,
      status,
    })

  }


  return (
    <form onSubmit={save} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
          <input
            type="text"
            required
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
          <input
            type="text"
            required
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
          <input
            type="tel"
            inputMode="tel"
            value={mobileNumber}
            onChange={e => setMobileNumber(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. 9876543210"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="name@example.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
        <input
          type="text"
          value={company}
          onChange={e => setCompany(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="e.g. Acme Inc"
        />
      </div>


      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Status</p>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="radio"
              name="status"
              value="active"
              checked={status === 'active'}
              onChange={() => setStatus('active')}
            />
            Active
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-sm">
            <input
              type="radio"
              name="status"
              value="inactive"
              checked={status === 'inactive'}
              onChange={() => setStatus('inactive')}
            />
            Inactive
          </label>
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}


function ContactDetail({
  contact,
  onEdit,
  onBack,
}: {
  contact: Contact
  onEdit: () => void
  onBack: () => void
}) {
  return (
    <div className="max-w-md">
      <button onClick={onBack} className="text-sm text-blue-600 hover:underline mb-5 flex items-center gap-1">
        ← Back to contacts
      </button>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-800">
            {contact.firstName} {contact.lastName}
          </h2>
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
              contact.status === 'active'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-600'
            }`}
          >
            {contact.status}
          </span>
        </div>

        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400">First Name</span>
            <span className="font-medium text-gray-800">{contact.firstName}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400">Last Name</span>
            <span className="font-medium text-gray-800">{contact.lastName}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400">Mobile</span>
            <span className="font-medium text-gray-800">{contact.mobileNumber || '—'}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400">Email</span>
            <span className="font-medium text-gray-800">{contact.email || '—'}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-gray-400">Company</span>
            <span className="font-medium text-gray-800">{contact.company || '—'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Status</span>
            <span className="font-medium text-gray-800 capitalize">{contact.status}</span>
          </div>

        </div>

        <button
          onClick={onEdit}
          className="mt-6 w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit Contact
        </button>
      </div>
    </div>
  )
}

function Contacts() {
  const dispatch = useDispatch()
  const contacts = useSelector((state: RootState) => state.contacts.list)

  const [mode, setMode] = useState<Mode>('list')
  const [selected, setSelected] = useState<Contact | null>(null)
  // Track which contact has a pending delete confirmation
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)

  function handleAdd(values: Omit<Contact, 'id'>) {
    dispatch(addContact({ ...values, id: crypto.randomUUID() }))
    setMode('list')
  }

  function handleUpdate(values: Omit<Contact, 'id'>) {
    if (!selected) return
    dispatch(updateContact({ ...values, id: selected.id }))
    setMode('list')
    setSelected(null)
  }

  function confirmDelete(id: string) {
    dispatch(deleteContact(id))
    setPendingDelete(null)
  }

  function openEdit(contact: Contact) {
    setSelected(contact)
    setMode('edit')
  }

  function openView(contact: Contact) {
    setSelected(contact)
    setMode('view')
  }

  // --- Render sub-views ---

  if (mode === 'view' && selected) {
    return (
      <ContactDetail
        contact={selected}
        onEdit={() => setMode('edit')}
        onBack={() => { setMode('list'); setSelected(null) }}
      />
    )
  }

  if (mode === 'add') {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Add New Contact</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-lg">
          <ContactForm
            defaultValues={{ firstName: '', lastName: '', mobileNumber: '', email: '', company: '', status: 'active' }}

            onSubmit={handleAdd}
            onCancel={() => setMode('list')}
            submitLabel="Save Contact"
          />
        </div>
      </div>
    )
  }

  if (mode === 'edit' && selected) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Contact</h1>
        <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-lg">
          {/* key={selected.id} forces a remount when switching between contacts */}
          <ContactForm
            key={selected.id}
            defaultValues={{
              firstName: selected.firstName,
              lastName: selected.lastName,
              mobileNumber: selected.mobileNumber,
              email: selected.email,
              company: selected.company,
              status: selected.status,
            }}

            onSubmit={handleUpdate}
            onCancel={() => { setMode('list'); setSelected(null) }}
            submitLabel="Update Contact"
          />
        </div>
      </div>
    )
  }

  // --- Main contact list ---
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Contacts</h1>
        <button
          onClick={() => setMode('add')}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Contact
        </button>
      </div>

      {contacts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <p className="text-gray-500 font-medium">No contacts yet</p>
          <p className="text-sm text-gray-400 mt-1">Click &quot;Add Contact&quot; to create your first one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {contacts.map(c => (
            <div key={c.id} className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-semibold text-gray-800 text-base">
                    {c.firstName} {c.lastName}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    c.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  {c.status}
                </span>
              </div>

              {/* Inline delete confirmation instead of browser confirm() */}
              {pendingDelete === c.id ? (
                <div className="text-sm">
                  <p className="text-gray-600 mb-2">Delete this contact?</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => confirmDelete(c.id)}
                      className="flex-1 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition-colors"
                    >
                      Yes, delete
                    </button>
                    <button
                      onClick={() => setPendingDelete(null)}
                      className="flex-1 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => openView(c)}
                    className="flex-1 py-1.5 text-xs bg-gray-50 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={() => openEdit(c)}
                    className="flex-1 py-1.5 text-xs bg-blue-50 text-blue-700 border border-blue-100 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setPendingDelete(c.id)}
                    className="flex-1 py-1.5 text-xs bg-red-50 text-red-600 border border-red-100 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Contacts
