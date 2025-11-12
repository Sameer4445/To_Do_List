// components/Settings.jsx
import React, { useState } from 'react';

const Settings = ({ userSettings, onSettingsUpdate }) => {
  const [settings, setSettings] = useState(userSettings);

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsUpdate(newSettings);
  };

  return (
    <div className="settings">
      <header className="settings-header">
        <h1>Settings</h1>
        <p>Customize your todo list experience</p>
      </header>

      <div className="settings-sections">
        <section className="settings-section">
          <h3>Appearance</h3>
          
          <div className="setting-item">
            <label>Theme</label>
            <select 
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div className="setting-item">
            <label>Default View</label>
            <select 
              value={settings.defaultView}
              onChange={(e) => handleSettingChange('defaultView', e.target.value)}
            >
              <option value="list">List View</option>
              <option value="calendar">Calendar View</option>
              <option value="dashboard">Dashboard</option>
            </select>
          </div>
        </section>

        <section className="settings-section">
          <h3>Notifications</h3>
          
          <div className="setting-item toggle">
            <div className="setting-info">
              <label>Due Date Reminders</label>
              <p>Get notified when tasks are due</p>
            </div>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={settings.dueDateReminders}
                onChange={(e) => handleSettingChange('dueDateReminders', e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item toggle">
            <div className="setting-info">
              <label>Daily Summary</label>
              <p>Receive daily task summary</p>
            </div>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={settings.dailySummary}
                onChange={(e) => handleSettingChange('dailySummary', e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </section>

        <section className="settings-section">
          <h3>Task Preferences</h3>
          
          <div className="setting-item">
            <label>Default Priority</label>
            <select 
              value={settings.defaultPriority}
              onChange={(e) => handleSettingChange('defaultPriority', e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="setting-item">
            <label>Items per page</label>
            <select 
              value={settings.itemsPerPage}
              onChange={(e) => handleSettingChange('itemsPerPage', parseInt(e.target.value))}
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
          </div>
        </section>

        <section className="settings-section">
          <h3>Data Management</h3>
          
          <div className="setting-actions">
            <button className="btn-secondary">Export Tasks</button>
            <button className="btn-secondary">Import Tasks</button>
            <button className="btn-danger">Clear All Data</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;