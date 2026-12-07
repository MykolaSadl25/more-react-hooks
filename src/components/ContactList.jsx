import ContactItem from "./ContactItem"
import { useContext } from "react"
import { ContactContext } from "../context/ContactContext";

function ContactList() {
    const {contacts, filter} = useContext(ContactContext)
console.log(contacts);

    const filteredContacts = contacts.filter((contact)=>contact.name.toLowerCase().includes(filter.toLowerCase()))

    return (
        <ul>
            {filteredContacts.map((item) => (
                <ContactItem key={item.id} contact={item} />
            ))}
        </ul>
    )
}

export default ContactList