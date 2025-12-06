import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

function Dashboard() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" />
  }

  // Redirect based on role
  if (user.role === 'admin') {
    return <Navigate to="/admin" />
  } else if (user.role === 'manager') {
    return <Navigate to="/manager" />
  } else {
    return <Navigate to="/customer" />
  }
}

export default Dashboard


