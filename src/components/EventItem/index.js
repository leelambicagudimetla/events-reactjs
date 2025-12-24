// Write your code here
import './index.css'

const EventItem = props => {
  const {events, setActiveId, isActive} = props
  const {imageUrl, id, name, location} = events
  const eventImage = isActive ? 'event-image active' : 'event-image'

  const onClickEvent = () => {
    setActiveId(id)
  }
  return (
    <li className="event-item">
      <button type="button" onClick={onClickEvent}>
        <img className={eventImage} src={imageUrl} alt="event" />
      </button>
      <p className="name">{name}</p>
      <p className="location">{location}</p>
    </li>
  )
}
export default EventItem
