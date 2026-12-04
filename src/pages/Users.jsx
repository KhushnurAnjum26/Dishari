import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import useDashboard from '../hooks/useDashboard'
import { userRoles, userStatuses } from '../data/users'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import StatusBadge from '../components/common/StatusBadge'
import Modal from '../components/common/Modal'
import ConfirmModal from '../components/common/ConfirmModal'
import UserForm from '../components/users/UserForm'
import { formatDate, getInitials } from '../utils/format'

function Users() {
  const { users, addUser, updateUser, deleteUser } = useDashboard()

  // What the admin has typed or picked in the filters
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Which pop-up is open
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null) // null = adding a new user
  const [userToDelete, setUserToDelete] = useState(null) // null = no delete pop-up

  // Keep only the users that match the search and both filters
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase()
    const matchesSearch =
      user.name.toLowerCase().includes(searchText) || user.email.toLowerCase().includes(searchText)
    const matchesRole = roleFilter === 'All' || user.role === roleFilter
    const matchesStatus = statusFilter === 'All' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  function openAddForm() {
    setEditingUser(null)
    setIsFormOpen(true)
  }

  function openEditForm(user) {
    setEditingUser(user)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingUser(null)
  }

  function handleSave(userData) {
    if (editingUser) {
      updateUser(userData)
    } else {
      addUser(userData)
    }
    closeForm()
  }

  function handleConfirmDelete() {
    deleteUser(userToDelete.id)
    setUserToDelete(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader description="Manage the people who use your store.">
        <button type="button" onClick={openAddForm} className="btn-primary">
          <Plus size={16} />
          Add user
        </button>
      </PageHeader>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email" />

        <select
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          className="input sm:w-40"
          aria-label="Filter by role"
        >
          <option value="All">All roles</option>
          {userRoles.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="input sm:w-40"
          aria-label="Filter by status"
        >
          <option value="All">All statuses</option>
          {userStatuses.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>

      {/* Users table */}
      <div className="card overflow-x-auto p-0">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="muted text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td>{user.role}</td>
                <td>
                  <StatusBadge status={user.status} />
                </td>
                <td className="muted">{formatDate(user.joined)}</td>
                <td>
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEditForm(user)}
                      className="icon-btn"
                      aria-label={`Edit ${user.name}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserToDelete(user)}
                      className="icon-btn hover:text-red-600 dark:hover:text-red-400"
                      aria-label={`Delete ${user.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Message when nothing matches */}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={5} className="muted py-10 text-center">
                  No users match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="muted text-sm">
        Showing {filteredUsers.length} of {users.length} users
      </p>

      {/* Pop-ups: only drawn when needed */}
      {isFormOpen && (
        <Modal title={editingUser ? 'Edit user' : 'Add user'} onClose={closeForm}>
          <UserForm user={editingUser} onSave={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {userToDelete && (
        <ConfirmModal
          title="Delete user?"
          message={`${userToDelete.name} will be removed. This can't be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setUserToDelete(null)}
        />
      )}
    </div>
  )
}

export default Users