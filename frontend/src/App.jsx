import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import PublicOnlyRoute from './components/PublicOnlyRoute'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import EmployeeListPage from './pages/EmployeeListPage'
import AddEmployeePage from './pages/AddEmployeePage'
import EmployeeDetailsPage from './pages/EmployeeDetailsPage'
import EditEmployeePage from './pages/EditEmployeePage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/employees" replace />} />

          {/* only when logged out */}
          <Route element={<PublicOnlyRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          {/* only when logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/employees" element={<EmployeeListPage />} />
            <Route path="/employees/add" element={<AddEmployeePage />} />
            <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
            <Route path="/employees/:id/edit" element={<EditEmployeePage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
