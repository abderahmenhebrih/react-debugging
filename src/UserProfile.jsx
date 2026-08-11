function UserProfile({ name, profession }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{profession}</p>
    </div>
  );
}

export default UserProfile;