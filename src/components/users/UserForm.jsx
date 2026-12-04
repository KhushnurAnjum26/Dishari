import { useState } from 'react'
import { userRoles, userStatuses } from '../../data/users'

// Empty values for the "Add user" form
const emptyUser = { name: '', email: '', role: 'Customer', status: 'Active' }

// The form inside the Add / Edit user pop-up.
// Props:
//   user     - the user being edited, or null when adding a new one
//   onSave   - called with the form data when the form is valid
//   onCancel - called when Cancel is clicked
function UserForm({ user, onSave, onCancel }) {
  // The form's current values. When editing, start with the user's details.
  const [formData, setFormData] = useState(user || emptyUser)
  const [error, setError] = useState('')

  // One function handles every field. Each input has a `name`
  // that matches a key in formData, e.g. name="email" updates formData.email.
  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    // Stop the browser from reloading the page, which is what forms do by default
    event.preventDefault()

    const name = formData.name.trim()
    const email = formData.email.trim()

    if (name === '' || email === '') {
      setError('Please fill in the name and email.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    onSave({ ...formData, name, email })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="user-name" className="label">
          Full name
        </label>
        <input id="user-name" name="name" value={formData.name} onChange={handleChange} className="input" />
      </div>

      <div>
        <label htmlFor="user-email" className="label">
          Email
        </label>
        <input
          id="user-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="input"
        />
      </div>

      {/* Two fields side by side */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="user-role" className="label">
            Role
          </label>
          <select id="user-role" name="role" value={formData.role} onChange={handleChange} className="input">
            {userRoles.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="user-status" className="label">
            Status
          </label>
          <select id="user-status" name="status" value={formData.status} onChange={handleChange} className="input">
            {userStatuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Only shown when there is an error message */}
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {user ? 'Save changes' : 'Add user'}
        </button>
      </div>
    </form>
  )
}

export default UserForm