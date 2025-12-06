import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { Plus, Edit, Trash2, User } from 'lucide-react'
import { usersAPI } from '../../services/api'
import toast from 'react-hot-toast'

function UsersManagement() {
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'manager',
    phone: '',
  })

  const queryClient = useQueryClient()
  const { data: users } = useQuery('users', () => usersAPI.getAll())
  const { data: managers } = useQuery('managers', () => usersAPI.getAll({ role: 'manager' }))
  const { data: customers } = useQuery('customers', () => usersAPI.getAll({ role: 'customer' }))

  const createMutation = useMutation(usersAPI.create, {
    onSuccess: () => {
      queryClient.invalidateQueries('users')
      setShowModal(false)
      resetForm()
      toast.success('User created successfully!')
    },
  })

  const deleteMutation = useMutation(usersAPI.delete, {
    onSuccess: () => {
      queryClient.invalidateQueries('users')
      toast.success('User deleted successfully!')
    },
  })

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'manager',
      phone: '',
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    createMutation.mutate(formData)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Users Management</h2>
        <button onClick={() => { resetForm(); setShowModal(true) }} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Manager</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="card text-center">
          <User className="w-12 h-12 text-blue-600 mx-auto mb-2" />
          <p className="text-3xl font-bold">{users?.data?.length || 0}</p>
          <p className="text-gray-600">Total Users</p>
        </div>
        <div className="card text-center">
          <User className="w-12 h-12 text-green-600 mx-auto mb-2" />
          <p className="text-3xl font-bold">{managers?.data?.length || 0}</p>
          <p className="text-gray-600">Managers</p>
        </div>
        <div className="card text-center">
          <User className="w-12 h-12 text-purple-600 mx-auto mb-2" />
          <p className="text-3xl font-bold">{customers?.data?.length || 0}</p>
          <p className="text-gray-600">Customers</p>
        </div>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Name</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Role</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.data?.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    {user.role !== 'admin' && (
                      <button
                        onClick={() => deleteMutation.mutate(user.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full">
            <h3 className="text-2xl font-bold mb-4">Add Manager</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="input-field"
                  minLength={6}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="flex space-x-4">
                <button type="submit" className="btn-primary flex-1">
                  Create
                </button>
                <button type="button" onClick={() => { setShowModal(false); resetForm() }} className="btn-secondary flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default UsersManagement


