import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function SignedInOnly({ children }) {
  const user = useSelector((state) => state.account.user)
  if (!user) return <Navigate to="/account/sign-in" replace />
  return children
}

export default SignedInOnly
