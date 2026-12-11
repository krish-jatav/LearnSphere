
import { Routes, Route } from "react-router-dom";

// Public pages
import Home from "./pages/public/Home";

// Authentication pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

// Authentication protection
import ProtectedRoute from "./pages/auth/ProtectedRoute";
import GuestRoute from "./pages/auth/GuestRoute";

// Student
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/student/Dashboard";
import Courses from "./pages/student/Courses";
import CourseDetails from "./pages/student/CourseDetails";
import LessonPlayer from "./pages/student/LessonPlayer";
import MyLearning from "./pages/student/MyLearning";
import Assessments from "./pages/student/Assessments";
import Progress from "./pages/student/Progress";
import SavedItems from "./pages/student/SavedItems";
import Settings from "./pages/student/Setting";
import Support from "./pages/student/Support";

// Instructor
import InstructorLayout from "./layouts/InstructorLayout";
import InstructorDashboard from "./pages/instructor/Dashboard";
import InstructorCourses from "./pages/instructor/Courses";
import CourseBuilder from "./pages/instructor/CourseBuilder";
import CreateCourse from "./pages/instructor/CreateCourse";
import LessonEditor from "./pages/instructor/LessonEditor";
import Students from "./pages/instructor/Students";
import StudentDetails from "./pages/instructor/StudentDetails";
import CreateStudent from "./pages/instructor/CreateStudent";
import Batches from "./pages/instructor/Batches";
import CreateBatch from "./pages/instructor/CreateBatch";
import BatchDetails from "./pages/instructor/BatchDetails";
import AssessmentsInstructor from "./pages/instructor/Assessments";
import CreateAssessment from "./pages/instructor/CreateAssessment";
import AssessmentDetails from "./pages/instructor/AssessmentDetails";
import ReviewSubmission from "./pages/instructor/ReviewSubmission";
import Reports from "./pages/instructor/Reports";
import InstructorSettings from "./pages/instructor/Settings";
import InstructorSupport from "./pages/instructor/Support";

// Institute Admin
import InstituteLayout from "./layouts/InstituteLayout";
import InstituteDashboard from "./pages/institute/Dashboard";
import InstituteStudents from "./pages/institute/Students";
import CreateInstituteStudent from "./pages/institute/CreateStudent";
import InstituteInstructors from "./pages/institute/Instructors";
import CreateInstructor from "./pages/institute/CreateInstructor";
import InstructorDetails from "./pages/institute/InstructorDetails";
import EditInstructor from "./pages/institute/EditInstructor";
import InstituteCourses from "./pages/institute/Courses";
import CreateInstituteCourse from "./pages/institute/CreateCourse";
import CourseDetailsInstitute from "./pages/institute/CourseDetails";
import EditCourse from "./pages/institute/EditCourse";
import InstituteBatches from "./pages/institute/Batches";
import CreateBatchInstitute from "./pages/institute/CreateBatch";
import BatchDetailsInstitute from "./pages/institute/BatchDetails";
import EditBatchInstitute from "./pages/institute/EditBatch";
import InstituteAssessments from "./pages/institute/Assessments";
import CreateAssessmentInstitute from "./pages/institute/CreateAssessment";
import AssessmentDetailsInstitute from "./pages/institute/AssessmentDetails";
import EditAssessment from "./pages/institute/EditAssessment";
import InstituteReports from "./pages/institute/Reports";
import InstituteSettings from "./pages/institute/Settings";
import InstituteSupport from "./pages/institute/Support";

// Super Admin
import SuperAdminLayout from "./layouts/SuperAdminLayout";
import SuperAdminDashboard from "./pages/superadmin/Dashboard";
import SuperAdminInstitutes from "./pages/superadmin/Institutes";
import InstituteDetails from "./pages/superadmin/InstituteDetails";
import SuperAdminUsers from "./pages/superadmin/Users";
import SuperAdminStudents from "./pages/superadmin/Students";
import SuperAdminSubscriptions from "./pages/superadmin/Subscriptions";
import SuperAdminPayments from "./pages/superadmin/Payments";
import SuperAdminReports from "./pages/superadmin/Reports";
import SuperAdminSettings from "./pages/superadmin/Settings";
import SuperAdminSupport from "./pages/superadmin/Support";
import SuperAdminAuditLogs from "./pages/superadmin/AuditLogs";
import RolesPermissions from "./pages/superadmin/RolesPermissions";
import Notifications from "./pages/superadmin/Notifications";
import PlatformConfiguration from "./pages/superadmin/PlatformConfiguration";
import AdminProfile from "./pages/superadmin/AdminProfile";

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<Home />} />

      {/* Guest-only routes */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
      </Route>

      {/* Student protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
        <Route path="/student" element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route
            path="courses/:courseId"
            element={<CourseDetails />}
          />
          <Route
            path="courses/:courseId/lessons/:lessonId"
            element={<LessonPlayer />}
          />
          <Route path="learning" element={<MyLearning />} />
          <Route path="assessments" element={<Assessments />} />
          <Route path="progress" element={<Progress />} />
          <Route path="saved" element={<SavedItems />} />
          <Route path="settings" element={<Settings />} />
          <Route path="support" element={<Support />} />
        </Route>
      </Route>

      {/* Instructor protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["instructor"]} />}>
        <Route path="/instructor" element={<InstructorLayout />}>
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="courses" element={<InstructorCourses />} />
          <Route path="courses/create" element={<CreateCourse />} />
          <Route
            path="courses/:courseId/builder"
            element={<CourseBuilder />}
          />
          <Route
            path="courses/:courseId/lessons/create"
            element={<LessonEditor />}
          />
          <Route path="students" element={<Students />} />
          <Route
            path="students/:studentId"
            element={<StudentDetails />}
          />
          <Route path="students/create" element={<CreateStudent />} />
          <Route path="batches" element={<Batches />} />
          <Route path="batches/create" element={<CreateBatch />} />
          <Route path="batches/:batchId" element={<BatchDetails />} />
          <Route
            path="assessments"
            element={<AssessmentsInstructor />}
          />
          <Route
            path="assessments/create"
            element={<CreateAssessment />}
          />
          <Route
            path="assessments/:assessmentId"
            element={<AssessmentDetails />}
          />
          <Route
            path="assessments/:assessmentId/submissions/:submissionId"
            element={<ReviewSubmission />}
          />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<InstructorSettings />} />
          <Route path="support" element={<InstructorSupport />} />
        </Route>
      </Route>

      {/* Institute Admin protected routes */}
      <Route
        element={<ProtectedRoute allowedRoles={["institute_admin"]} />}
      >
        <Route path="/institute" element={<InstituteLayout />}>
          <Route path="dashboard" element={<InstituteDashboard />} />
          <Route path="students" element={<InstituteStudents />} />
          <Route
            path="students/create"
            element={<CreateInstituteStudent />}
          />
          <Route path="instructors" element={<InstituteInstructors />} />
          <Route
            path="instructors/create"
            element={<CreateInstructor />}
          />
          <Route
            path="instructors/:instructorId"
            element={<InstructorDetails />}
          />
          <Route
            path="instructors/:instructorId/edit"
            element={<EditInstructor />}
          />
          <Route path="courses" element={<InstituteCourses />} />
          <Route
            path="courses/create"
            element={<CreateInstituteCourse />}
          />
          <Route
            path="courses/:courseId"
            element={<CourseDetailsInstitute />}
          />
          <Route
            path="courses/:courseId/edit"
            element={<EditCourse />}
          />
          <Route path="batches" element={<InstituteBatches />} />
          <Route
            path="batches/create"
            element={<CreateBatchInstitute />}
          />
          <Route
            path="batches/:batchId"
            element={<BatchDetailsInstitute />}
          />
          <Route
            path="batches/:batchId/edit"
            element={<EditBatchInstitute />}
          />
          <Route path="assessments" element={<InstituteAssessments />} />
          <Route
            path="assessments/create"
            element={<CreateAssessmentInstitute />}
          />
          <Route
            path="assessments/:assessmentId"
            element={<AssessmentDetailsInstitute />}
          />
          <Route
            path="assessments/:assessmentId/edit"
            element={<EditAssessment />}
          />
          <Route path="reports" element={<InstituteReports />} />
          <Route path="settings" element={<InstituteSettings />} />
          <Route path="support" element={<InstituteSupport />} />
        </Route>
      </Route>

      {/* Super Admin protected routes */}
      <Route element={<ProtectedRoute allowedRoles={["super_admin"]} />}>
        <Route path="/superadmin" element={<SuperAdminLayout />}>
          <Route path="dashboard" element={<SuperAdminDashboard />} />
          <Route path="institutes" element={<SuperAdminInstitutes />} />
          <Route
            path="institutes/:instituteId"
            element={<InstituteDetails />}
          />
          <Route path="users" element={<SuperAdminUsers />} />
          <Route path="students" element={<SuperAdminStudents />} />
          <Route
            path="subscriptions"
            element={<SuperAdminSubscriptions />}
          />
          <Route path="payments" element={<SuperAdminPayments />} />
          <Route path="reports" element={<SuperAdminReports />} />
          <Route path="settings" element={<SuperAdminSettings />} />
          <Route path="support" element={<SuperAdminSupport />} />
          <Route path="audit-logs" element={<SuperAdminAuditLogs />} />
          <Route
            path="roles-permissions"
            element={<RolesPermissions />}
          />
          <Route path="notifications" element={<Notifications />} />
          <Route
            path="platform-configuration"
            element={<PlatformConfiguration />}
          />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<div className="p-8">Page not found</div>} />
    </Routes>
  );
}
