import React, { Component } from 'react'
import UserProfile from '../../components/profile/userProfile/UserProfile';
import ProfileReview from '../../components/profile/profileReview/ProfileReview';

export class ProfilePage extends Component {
  render() {
    return (
      <div>
        <UserProfile/>
        <ProfileReview/>
      </div>
    )
  }
}

export default ProfilePage