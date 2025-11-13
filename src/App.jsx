import { useState, useEffect } from "react"
import { getGuests, getGuest } from "./guests.js"


export default function App() {
  const [selectedGuest, setSelectedGuest] = useState(null)
return( 
<>
<h1>Guests</h1>
   {selectedGuest ? (
        <>
          <GuestDetails guestId={selectedGuest} />
          <button onClick={() => setSelectedGuest(null)}>Back</button>
        </>
      ) : (
        <GuestList setSelectedGuest={setSelectedGuest} />
      )}
    </>
  );
}





function GuestList({ setSelectedGuest }) {
  const [guestList, setGuestList] = useState([])

  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuests();
      setGuestList(data);
    }
    syncGuests()
  }, []);


  

return (
<>
<div className="guest-header">
    <span>Name</span>
    <span>Email</span>
    <span>Phone</span>
  </div>



  <ul className="guests">
    {guestList.map((guest) => (
      <li key={guest.id} onClick={() => 
        setSelectedGuest(guest.id)}>
          <span>{guest.name}</span> 
          <span>{guest.email}</span> 
          <span>{guest.phone}</span>
        </li>
      ))}
    

  </ul>

</>
)
}

function GuestDetails({ guestId }) {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    const syncGuest = async () => {
      if (!guestId) return;
      const data = await getGuest(guestId);
      setGuest(data)
    }
    syncGuest()
  }, [guestId]);

  if (!guest) {
    return <p>Please select a guest to see details</p>
  }

  return (
    <article className="guest">
    <h2>
      {guest.name}
    </h2>
    <p>Email: {guest.email}</p>
    <p>Phone Number: {guest.phone}</p>
    <p>Bio: {guest.bio}</p>
    <p>Occupation: {guest.job}</p>

    </article>
  )
}