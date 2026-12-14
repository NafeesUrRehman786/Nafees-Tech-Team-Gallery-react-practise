import MemberCard from './components/MemberCard'

function App() {
  const members = [
    {
      id: 1,
      name: 'M Nafees Ur Rehman',
      role: 'Frontend Developer',
      photo: 'https://i.pravatar.cc/300?img=11',
      description: 'Passionate about creating beautiful user interfaces.'
    },
    {
      id: 2,
      name: 'Sara Khan',
      role: 'UI/UX Designer',
      photo: 'https://i.pravatar.cc/300?img=47',
      description: 'Loves designing modern and user-friendly experiences.'
    },
    {
      id: 3,
      name: 'Usman Malik',
      role: 'Backend Developer',
      photo: 'https://i.pravatar.cc/300?img=12',
      description: 'Builds powerful and secure backend systems.'
    },
    {
      id: 4,
      name: 'Ayesha Noor',
      role: 'React Developer',
      photo: 'https://i.pravatar.cc/300?img=44',
      description: 'Enjoys building reusable React components.'
    },
    {
      id: 5,
      name: 'Hamza Ali',
      role: 'Project Manager',
      photo: 'https://i.pravatar.cc/300?img=13',
      description: 'Manages projects and coordinates team activities.'
    },
    {
      id: 6,
      name: 'Zainab Fatima',
      role: 'Graphic Designer',
      photo: 'https://i.pravatar.cc/300?img=45',
      description: 'Creates creative graphics and visual designs.'
    }
  ]

  return (
    <div className="container py-5">
      <div className="team-header text-center mb-5">
        <div className="brand-name">
          <span className="brand-title">
            NAFEES
            <small>TECH CO PVT LTD</small>
          </span>
        </div>
        <h1>Our Team</h1>
        <p>Meet Our Amazing Team Members</p>
        <div className="header-line" />
        <div className="team-note">A small team with big ideas</div>
      </div>

      <div className="row g-4">
        {members.map((member) => (
          <div className="col-md-6 col-lg-4" key={member.id}>
            <MemberCard
              name={member.name}
              role={member.role}
              photo={member.photo}
              description={member.description}
            />
          </div>
        ))}
      </div>

      <section className="team-story text-center" aria-labelledby="team-story-title">
        <span className="team-story-label">One team, many talents</span>
        <h2 id="team-story-title">Great people make great things happen.</h2>
        <p>
          We bring our different skills together, support each other, and turn
          bold ideas into thoughtful digital experiences.
        </p>
      </section>
    </div>
  )
}

export default App
