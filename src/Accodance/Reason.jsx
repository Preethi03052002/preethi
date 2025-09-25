function Reason({icon,title,description}){
  return (
  <>
  <div className="reason-card">
    <h3>{title}</h3>
    <p>{description}</p>
    <div className="reason-icon">{icon}</div>
  </div>
  </>
  )
}
export default Reason;