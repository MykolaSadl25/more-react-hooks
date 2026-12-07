import { useState,useContext,useRef  } from "react"
import { ContactContext } from "../context/ContactContext"

function ContactForm() {

    const {contacts, setContacts} = useContext(ContactContext)

    const [name,setName]=useState("")
    const [phoneNumber,setPhoneNumber]=useState("")

    const handleSubmit = (evt)=>{
        evt.preventDefault()
        const newContact = {
            id: Date.now(),
            name,
            number: phoneNumber
        }

        setContacts([...contacts, newContact])
        
        setName("")
        setPhoneNumber("")
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name of contact" onChange={(evt)=>setName(evt.target.value)} value={name}/>
            <input type="text" placeholder="Phone Number" onChange={(evt)=>setPhoneNumber(evt.target.value)} value={phoneNumber}/>
          <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default ContactForm