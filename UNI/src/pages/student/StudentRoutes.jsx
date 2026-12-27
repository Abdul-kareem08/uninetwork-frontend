
import { Routes, Route, Navigate } from 'react-router-dom';

import StudentLayout from './components/StudentLayout';
import ProtectedRoute from '../auth/ProtectedRoute';

import StudentDashboard from './dashboard/StudentDashboard';
import StudentProfile from './profile/StudentProfile';
import Discovery from './discovery/Discovery';
import ExploreProjects from './explore/ExploreProjects';
import Invitations from './invitations/Invitations';
import MyProjects from './myprojects/MyProjects';
import MyTeams from './myteams/MyTeams';
import MyApplications from './myapplications/MyApplications';
import Messages from './messages/Messages';
import Notifications from './notifications/Notifications';

function StudentRoutes() {
  return (
    <Routes>
      <Route
        element={
          <ProtectedRoute>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="discovery" element={<Discovery />} />
        <Route path="explore" element={<ExploreProjects />} />
        <Route path="invitations" element={<Invitations />} />
        <Route path="my-projects" element={<MyProjects />} />
        <Route path="myteams" element={<MyTeams />} />
        <Route path="my-applications" element={<MyApplications />} />
        <Route path="messages" element={<Messages />} />
        <Route path="notifications" element={<Notifications />} />

        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default StudentRoutes;
