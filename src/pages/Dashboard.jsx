"use client"
import { useSelector } from "react-redux"
import ApplicantDashboard from "../components/dashboard/ApplicantDashboard"
import EmployerDashboard from "../components/dashboard/EmployerDashboard"
import LoadingSpinner from "../components/common/LoadingSpinner"

const Dashboard = () => {
  const { user, isLoading } = useSelector((state) => state.auth)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600">Please log in to access your dashboard.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {user.role === "applicant" ? <ApplicantDashboard /> : <EmployerDashboard />}
    </div>
  )
}

export default Dashboard
