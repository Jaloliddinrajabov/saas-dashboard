import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Settings.css';

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="settings-container animate-fade-in">
      <div className="settings-tabs">
        <button 
          className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button 
          className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          Notifications
        </button>
        <button 
          className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveTab('security')}
        >
          Security
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="settings-card animate-fade-in">
          <h2 className="settings-section-title">Personal Information</h2>
          <p className="settings-section-desc">Update your photo and personal details.</p>

          <div className="profile-upload">
            <img src={user?.avatar} alt="Profile" className="profile-avatar" />
            <div>
              <button className="btn-outline">Change Photo</button>
              <p style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                JPG, GIF or PNG. 1MB max.
              </p>
            </div>
          </div>

          <form className="settings-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name</label>
                <input type="text" className="form-input" defaultValue={user?.name.split(' ')[0]} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input type="text" className="form-input" defaultValue={user?.name.split(' ')[1] || ''} />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" defaultValue={user?.email} />
            </div>

            <div className="form-group">
              <label className="form-label">Role</label>
              <input type="text" className="form-input" defaultValue="Administrator" disabled style={{ background: 'var(--bg-card-hover)', cursor: 'not-allowed' }} />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-outline">Cancel</button>
              <button type="button" className="btn-save">Save Changes</button>
            </div>
          </form>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div className="settings-card animate-fade-in">
          <h2 className="settings-section-title">Notification Preferences</h2>
          <p className="settings-section-desc">Choose what we should notify you about.</p>

          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-title">Email Notifications</span>
              <span className="toggle-desc">Receive updates about activity directly to your email.</span>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-title">Marketing Updates</span>
              <span className="toggle-desc">Receive news, special offers, and feature updates.</span>
            </div>
            <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label>
          </div>

          <div className="toggle-row">
            <div className="toggle-info">
              <span className="toggle-title">Security Alerts</span>
              <span className="toggle-desc">Get notified about important security activity.</span>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked disabled />
              <span className="slider" style={{ opacity: 0.7, cursor: 'not-allowed' }}></span>
            </label>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="settings-card animate-fade-in">
          <h2 className="settings-section-title">Security Settings</h2>
          <p className="settings-section-desc">Manage your password and security preferences.</p>

          <form className="settings-form">
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input type="password" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input type="password" className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input type="password" className="form-input" />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-save">Update Password</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
