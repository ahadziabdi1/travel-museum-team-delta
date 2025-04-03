import React, { Component } from 'react'
import Header from '../../components/Header'
import UserProfile from '../components/UserProfile'
import ProfileReview from '../components/ProfileReview'
import Footer from '../../components/Footer'

export class ProfilePage extends Component {
  render() {
    return (
      <div>
        <Header />
        <UserProfile/>
        <ProfileReview/>
        <Footer/>

      </div>
    )
  }
}

export default ProfilePage