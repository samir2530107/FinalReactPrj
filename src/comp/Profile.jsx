import { useState } from 'react'

function MemberProfile({
  name,
  studentId,
  major,
  hobbies,
  interests,
  initials,
  origin,
  studyingIn,
  imageUrl,
}) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="member-card featured-member">
      <div className="member-cover cover-blue">
        <span className="member-avatar">
          {imageUrl && !imageFailed ? (
            <>
              <img
                src={imageUrl}
                alt={name}
                onError={() => setImageFailed(true)}
              />
              <span className="avatar-initials">{initials}</span>
            </>
          ) : (
            initials
          )}
        </span>
        <span className="cover-mark">♞</span>
      </div>

      <div className="member-info">
        <p className="eyebrow">STUDENT PROFILE</p>
        <h3>{name}</h3>

        <div className="member-meta-grid">
          <span><small>STUDENT ID</small><strong>{studentId}</strong></span>
          <span><small>MAJOR</small><strong>{major}</strong></span>
          <span><small>FROM</small><strong>{origin}</strong></span>
          <span><small>CURRENTLY STUDYING IN</small><strong>{studyingIn}</strong></span>
        </div>

        <div className="member-divider" />

        <h4>Hobbies</h4>
        <div className="tag-list">
          {hobbies.map(hobby => <span key={hobby}>{hobby}</span>)}
        </div>

        <h4>Interests</h4>
        <div className="tag-list interest-list">
          {interests.map(interest => <span key={interest}>{interest}</span>)}
        </div>

        <h4>React skills practiced</h4>
        <div className="tag-list skill-list">
          <span>Components</span>
          <span>Props</span>
          <span>State</span>
          <span>React Router</span>
          <span>useEffect</span>
        </div>
      </div>
    </article>
  )
}

function Profile() {
  return (
    <div className="page inner-page">
      <div className="page-intro-row">
        <div>
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h1 className="page-title">Samir Magar</h1>
          <p className="page-subtitle">
            IT student from Nepal, currently studying in South Korea.
          </p>
        </div>
        <span className="page-number">02 / 05</span>
      </div>

      <div className="member-grid single-member-grid">
        <MemberProfile
          name="Samir Magar"
          studentId="2530107"
          major="IT"
          hobbies={[
            'Playing football',
            'Watching movies',
            'Reading books',
            'Listening to music',
          ]}
          interests={['Learning Korean', 'Chess', 'Programming']}
          initials="SM"
          origin="Nepal"
          studyingIn="South Korea"
          imageUrl="/profileimg/samir.jpg"
        />
      </div>

      <p className="profile-note">
        I enjoy learning new skills, exploring creative ideas, and building
        projects that help me practice what I learn.
      </p>

      {/* <p className="team-requirement-note"> 
        If submitting as a two-person team, add your teammate’s profile too—the
        assignment asks for both members.
      {/* </p> */}
    </div>
  )
}

export default Profile