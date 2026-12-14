function MemberCard({ name, role, photo, description }) {
  return (
    <div className="card h-100 shadow">
      <img src={photo} className="card-img-top" alt={name} />

      <div className="card-body">
        <h4>{name}</h4>
        <h6>{role}</h6>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default MemberCard