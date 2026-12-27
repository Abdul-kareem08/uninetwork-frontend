
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

import StudentSidebar from './StudentSidebar';
import StudentNavbar from './StudentNavbar';

import './StudentComponents.css';

function StudentLayout() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="student-layout">

      <StudentSidebar
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <div className="student-main">

        <StudentNavbar
          onMenuClick={() => setIsOpen(!isOpen)}
        />

        <main className="student-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default StudentLayout;
