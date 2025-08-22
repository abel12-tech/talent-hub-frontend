"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { FileText, Clock, CheckCircle, XCircle, Search, User, Mail, MapPin } from "lucide-react"
import { fetchUserApplications } from "../../store/slices/applicationSlice"
import { fetchJobs } from "../../store/slices/jobSlice"
import ApplicationCard from "../applications/ApplicationCard"
import ApplicationDetailModal from "../applications/ApplicationDetailModal"
import LoadingSpinner from "../common/LoadingSpinner"

const ApplicantDashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { userApplications, isLoading: applicationsLoading } = useSelector((state) => state.applications)
  const { jobs, isLoading: jobsLoading } = useSelector((state) => state.jobs)

  const [selectedApplication, setSelectedApplication] = useState(null)

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserApplications({ userId: user.id, params: { limit: 5 } }))
      dispatch(fetchJobs({ limit: 6 }))
    }
  }, [dispatch, user])

  const handleViewDetails = (application) => {
    setSelectedApplication(application)
  }

  const handleCloseModal = () => {
    setSelectedApplication(null)
  }

  // Calculate statistics
  const getApplicationStats = () => {
    const stats = {
      total: userApplications.length,
      applied: 0,
      shortlisted: 0,
      rejected: 0,
      hired: 0,
    }

    userApplications.forEach((app) => {
      stats[app.status] = (stats[app.status] || 0) + 1
    })

    return stats
  }

  const stats = getApplicationStats()

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600">Here's an overview of your job search activity</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.applied + stats.shortlisted}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Hired</p>
                <p className="text-2xl font-bold text-gray-900">{stats.hired}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-lg">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
                  <Link to="/applications" className="text-primary hover:text-blue-700 text-sm font-medium">
                    View All
                  </Link>
                </div>
              </div>
              <div className="p-6">
                {applicationsLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : userApplications.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                    <p className="text-gray-600 mb-4">Start applying for jobs to track your progress here.</p>
                    <Link to="/jobs" className="btn-primary">
                      Browse Jobs
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userApplications.slice(0, 3).map((application) => (
                      <ApplicationCard
                        key={application._id}
                        application={application}
                        userRole="applicant"
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{user?.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-700">{user?.email}</span>
                </div>
                {user?.profile?.bio && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600">{user.profile.bio}</p>
                  </div>
                )}
                {user?.profile?.skills && user.profile.skills.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {user.profile.skills.slice(0, 5).map((skill, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <button className="w-full mt-4 text-primary hover:text-blue-700 text-sm font-medium">
                Update Profile
              </button>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/jobs"
                  className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <Search className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">Browse Jobs</span>
                </Link>
                <Link
                  to="/applications"
                  className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">My Applications</span>
                </Link>
                <button className="w-full flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                  <User className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">Update Profile</span>
                </button>
              </div>
            </div>

            {/* Application Status Breakdown */}
            {stats.total > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Applied</span>
                    <span className="text-sm font-medium text-blue-600">{stats.applied}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Shortlisted</span>
                    <span className="text-sm font-medium text-yellow-600">{stats.shortlisted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Hired</span>
                    <span className="text-sm font-medium text-green-600">{stats.hired}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rejected</span>
                    <span className="text-sm font-medium text-red-600">{stats.rejected}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recommended Jobs */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recommended Jobs</h2>
                <Link to="/jobs" className="text-primary hover:text-blue-700 text-sm font-medium">
                  View All Jobs
                </Link>
              </div>
            </div>
            <div className="p-6">
              {jobsLoading ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {jobs.slice(0, 6).map((job) => (
                    <div
                      key={job._id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">{job.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{job.company}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <p className="text-gray-700 text-sm line-clamp-2 mb-3">{job.description}</p>
                      <Link to={`/jobs/${job._id}`} className="text-primary hover:text-blue-700 text-sm font-medium">
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Application Detail Modal */}
      {selectedApplication && (
        <ApplicationDetailModal application={selectedApplication} onClose={handleCloseModal} userRole="applicant" />
      )}
    </div>
  )
}

export default ApplicantDashboard
