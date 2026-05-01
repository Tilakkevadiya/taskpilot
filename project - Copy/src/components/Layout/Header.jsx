import React, { useState, useEffect } from 'react'
import { Search, Crown, User, LogOut, ChevronDown, Camera, Edit } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useUsage } from '../../context/UsageContext'
import axios from 'axios'
import './Header.css'

const Header = ({ userData, onLogout }) => {
  const [showProfile, setShowProfile] = useState(false)
  const [showPhotoEditor, setShowPhotoEditor] = useState(false)
  const photoStorageKey = `userProfilePhoto_${userData?.email || 'guest'}`
  const [profilePhoto, setProfilePhoto] = useState(localStorage.getItem(photoStorageKey) || null)

  useEffect(() => {
    setProfilePhoto(localStorage.getItem(photoStorageKey) || null)
  }, [photoStorageKey])
  const navigate = useNavigate()
  const { usage } = useUsage()

  const isPremium = usage?.plan === 'PREMIUM'

  const cartoonAvatars = [
    '👨‍💼', '👩‍💼', '🧑‍💼', '👨‍🎓', '👩‍🎓', '🧑‍🎓',
    '👨‍🍳', '👩‍🍳', '🧑‍🍳', '👨‍🎨', '👩‍🎨', '🧑‍🎨',
    '👨‍🔧', '👩‍🔧', '🧑‍🔧', '👨‍⚕️', '👩‍⚕️', '🧑‍⚕️',
    '👨‍💻', '👩‍💻', '🧑‍💻', '👨‍🚀', '👩‍🚀', '🧑‍🚀',
    '🦸', '🦹', '🦺', '🦸‍♂️', '🦹‍♂️', '🦺‍♂️',
    '🤖', '👽', '🤠', '🦄', '🦢', '🦣'
  ]

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const photoData = e.target.result
        setProfilePhoto(photoData)
        localStorage.setItem(photoStorageKey, photoData)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAvatarSelect = (avatar) => {
    setProfilePhoto(avatar)
    localStorage.setItem(photoStorageKey, avatar)
  }

  const handleRemovePhoto = () => {
    setProfilePhoto(null)
    localStorage.removeItem(photoStorageKey)
  }

  const handleLogout = () => {
    onLogout()
    setShowProfile(false)
  }

  return (
    <header className="header">
      <div className="header-actions">
        {isPremium ? (
          <div className="premium-badge">
            <Crown size={16} />
            Premium
          </div>
        ) : (
          <button className="premium-btn" onClick={() => navigate('/upgrade')} data-premium-btn>
            <Crown size={18} />
            Upgrade to Premium
          </button>
        )}

        <div className="profile-section">
          <button
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              {profilePhoto ? (
                profilePhoto.startsWith('data:') ? (
                  <img src={profilePhoto} alt="Profile" className="profile-photo" />
                ) : (
                  <span className="profile-emoji">{profilePhoto}</span>
                )
              ) : (
                <User size={20} />
              )}
            </div>
            <ChevronDown size={16} className={`dropdown-arrow ${showProfile ? 'open' : ''}`} />
          </button>

          {showProfile && (
            <div className="profile-dropdown">
              <div className="profile-header">
                <div className="profile-info">
                  <div className="profile-avatar-large" onClick={() => setShowPhotoEditor(true)}>
                    {profilePhoto ? (
                      profilePhoto.startsWith('data:') ? (
                        <img src={profilePhoto} alt="Profile" className="profile-photo-large" />
                      ) : (
                        <span className="profile-emoji-large">{profilePhoto}</span>
                      )
                    ) : (
                      <User size={24} />
                    )}
                    <div className="edit-photo-overlay">
                      <Camera size={16} />
                    </div>
                  </div>
                  <div className="profile-details">
                    <h4>{userData?.name || 'User'}</h4>
                    <p>{userData?.email || 'user@example.com'}</p>
                    {isPremium && (
                      <span className="premium-status">
                        <Crown size={12} />
                        Premium
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="profile-menu">
                <button className="menu-item" onClick={() => setShowPhotoEditor(true)}>
                  <Edit size={18} />
                  <span>Edit Profile Photo</span>
                </button>
                <button className="menu-item" onClick={() => { navigate('/upgrade'); setShowProfile(false) }}>
                  <Crown size={18} />
                  <span>{isPremium ? 'Manage Plan' : 'Upgrade to Premium'}</span>
                </button>
                <div className="menu-divider"></div>
                <button className="menu-item logout" onClick={handleLogout}>
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}

          {showPhotoEditor && (
            <div className="photo-editor-overlay">
              <div className="photo-editor-modal">
                <div className="photo-editor-header">
                  <h3>Edit Profile Photo</h3>
                  <button className="close-btn" onClick={() => setShowPhotoEditor(false)}>
                    <User size={20} />
                  </button>
                </div>

                <div className="photo-editor-content">
                  <div className="photo-upload-section">
                    <h4>Upload Photo</h4>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="photo-input"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="photo-upload-btn">
                      <Camera size={20} />
                      Choose Photo
                    </label>
                  </div>

                  <div className="avatar-section">
                    <h4>Choose Avatar</h4>
                    <div className="avatar-grid">
                      {cartoonAvatars.map((avatar, index) => (
                        <button
                          key={index}
                          className={`avatar-option ${profilePhoto === avatar ? 'selected' : ''}`}
                          onClick={() => handleAvatarSelect(avatar)}
                        >
                          <span className="avatar-emoji">{avatar}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="photo-actions">
                    <button className="save-photo-btn" onClick={() => setShowPhotoEditor(false)}>
                      Save Changes
                    </button>
                    {profilePhoto && (
                      <button className="remove-photo-btn" onClick={handleRemovePhoto}>
                        Remove Photo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
