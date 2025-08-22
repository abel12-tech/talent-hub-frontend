"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import {
  Briefcase,
  Users,
  TrendingUp,
  Plus,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  DollarSign,
  BarChart3,
} from "lucide-react"
import { fetchEmployerJobs, deleteJob } from "../../store/slices/jobSlice"
import LoadingSpinner from "../common/LoadingSpinner"
import toast from "react-hot-toast"

const EmployerDashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { employerJobs, isLoading } = useSelector((state) => state.jobs)

  const [showDeleteModal, setShowDeleteModal] = useState(null)

  useEffect(() => {
    dispatch(fetchEmployerJobs({ limit: 10 }))
  }, [dispatch])

  const handleDeleteJob = async (jobId) => {
    try {
      const result = await dispatch(deleteJob(jobId))
      if (deleteJob.fulfilled.match(result)) {
        toast.success("Job deleted successfully!")
        setShowDeleteModal(null)
      }
    } catch (error) {
      toast.error("Failed to delete job")
    }
  }

  // Calculate statistics
  const getJobStats = () => {
    const stats = {
      totalJobs: employerJobs.length,
      activeJobs: employerJobs.filter((job) => job.status === "active").length,
      totalApplications: employerJobs.reduce((sum, job) => sum + (job.applicationCount || 0), 0),
      avgApplicationsPerJob:
        employerJobs.length > 0
          ? Math.round(employerJobs.reduce((sum, job) => sum + (job.applicationCount || 0), 0) / employerJobs.length)
          : 0,
    }
    return stats
  }

  const stats = getJobStats()

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return "Not specified"
    if (salary.min && salary.max) {
      return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()}`
    }
    if (salary.min) return `From $${salary.min.toLocaleString()}`
    if (salary.max) return `Up to $${salary.max.toLocaleString()}`
  }

  const formatJobType = (type) => {
    return type
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h1>
              <p className="text-gray-600">Manage your job postings and track applications</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to="/post-job" className="btn-primary flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Post New Job</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalJobs}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.activeJobs}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalApplications}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <BarChart3 className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg. Applications</p>
                <p className="text-2xl font-bold text-gray-900">{stats.avgApplicationsPerJob}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Management */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Your Job Postings</h2>
              <Link to="/post-job" className="text-primary hover:text-blue-700 text-sm font-medium">
                Post New Job
              </Link>
            </div>
          </div>
          <div className="p-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : employerJobs.length === 0 ? (
              <div className="text-center py-8">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No job postings yet</h3>
                <p className="text-gray-600 mb-4">Create your first job posting to start attracting candidates.</p>
                <Link to="/post-job" className="btn-primary">
                  Post Your First Job
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {employerJobs.map((job) => (
                  <div
                    key={job._id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                            <p className="text-gray-600 font-medium">{job.company}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                job.status === "active"
                                  ? "bg-green-100 text-green-800"
                                  : job.status === "closed"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                            </span>
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                              {formatJobType(job.jobType)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="h-4 w-4" />
                            <span>{formatSalary(job.salary)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{job.applicationCount || 0} applications</span>
                          </div>
                        </div>

                        <p className="text-gray-700 line-clamp-2 mb-4">{job.description}</p>

                        {job.skills && job.skills.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {job.skills.slice(0, 5).map((skill, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                                {skill}
                              </span>
                            ))}
                            {job.skills.length > 5 && (
                              <span className="text-gray-500 text-sm">+{job.skills.length - 5} more</span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 md:mt-0 md:ml-6 flex flex-col space-y-2">
                        <Link
                          to={`/jobs/${job._id}`}
                          className="btn-primary flex items-center space-x-2 justify-center text-sm"
                        >
                          <Eye className="h-4 w-4" />
                          <span>View</span>
                        </Link>
                        <Link
                          to={`/jobs/${job._id}/applications`}
                          className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 justify-center text-sm"
                        >
                          <Users className="h-4 w-4" />
                          <span>Applications ({job.applicationCount || 0})</span>
                        </Link>
                        <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center space-x-2 justify-center text-sm">
                          <Edit className="h-4 w-4" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => setShowDeleteModal(job._id)}
                          className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center space-x-2 justify-center text-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Job Posting</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this job posting? This action cannot be undone and all associated
              applications will be removed.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeleteModal(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteJob(showDeleteModal)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmployerDashboard
