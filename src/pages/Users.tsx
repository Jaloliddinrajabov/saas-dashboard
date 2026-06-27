import { useState } from 'react';
import { Search, Plus, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import './Users.css';

const mockUsers = [
  { id: 1, name: 'Alex Johnson', email: 'alex.j@company.com', role: 'Admin', status: 'Active', lastActive: '2 mins ago', avatar: 'https://ui-avatars.com/api/?name=Alex+Johnson&background=random' },
  { id: 2, name: 'Sarah Williams', email: 'sarah.w@company.com', role: 'Editor', status: 'Active', lastActive: '1 hr ago', avatar: 'https://ui-avatars.com/api/?name=Sarah+Williams&background=random' },
  { id: 3, name: 'Michael Chen', email: 'm.chen@company.com', role: 'Viewer', status: 'Inactive', lastActive: '2 days ago', avatar: 'https://ui-avatars.com/api/?name=Michael+Chen&background=random' },
  { id: 4, name: 'Emily Davis', email: 'edavis@company.com', role: 'Editor', status: 'Active', lastActive: '5 mins ago', avatar: 'https://ui-avatars.com/api/?name=Emily+Davis&background=random' },
  { id: 5, name: 'James Wilson', email: 'james.w@company.com', role: 'Viewer', status: 'Active', lastActive: '12 hrs ago', avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=random' },
];

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="users-container animate-fade-in">
      <div className="users-header">
        <div className="search-box">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search users by name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn-add">
          <Plus size={18} />
          <span>Add User</span>
        </button>
      </div>

      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <div className="user-cell">
                    <img src={user.avatar} alt={user.name} />
                    <div className="user-name-cell">
                      <span className="user-name-text">{user.name}</span>
                      <span className="user-email-text">{user.email}</span>
                    </div>
                  </div>
                </td>
                <td>{user.role}</td>
                <td>
                  <span className={`status-badge ${user.status === 'Active' ? 'status-active' : 'status-inactive'}`}>
                    {user.status}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  {user.lastActive}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button className="action-btn" aria-label="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button className="action-btn" aria-label="Delete">
                      <Trash2 size={16} />
                    </button>
                    <button className="action-btn" aria-label="More">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '40px' }}>
                  No users found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Showing <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>1</span> to <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{filteredUsers.length}</span> of <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{mockUsers.length}</span> results
        </div>
        <div className="pagination-controls">
          <button className="page-btn" disabled>Previous</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">Next</button>
        </div>
      </div>
    </div>
  );
}
