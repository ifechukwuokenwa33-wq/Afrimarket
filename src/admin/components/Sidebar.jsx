
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">
      <nav>
        <ul className="admin-nav-list">
          <li>
            <NavLink to="/admin/dashboard">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/admin/manage-products">Manage Products</NavLink>
          </li>
          <li>
            <NavLink to="/admin/manage-users">Manage Users</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
