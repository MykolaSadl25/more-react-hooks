import { createContext, useState,useEffect } from "react";


export const ContactContext = createContext()


export function ContactProvider({children}){
    const [filter, setFilter] = useState("")
const [contacts, setContacts] = useState(()=>{
  const saveContact = localStorage.getItem("information");
  if(saveContact){
    return( JSON.parse(saveContact))
  }
return([  {
    id: '1',
    name: 'Іван Петренко',
    number: '+380501112233',
  },
  {
    id: '2',
    name: 'Марія Коваленко',
    number: '+380671234567',
  },
  {
    id: '3',
    name: 'Олег Шевченко',
    number: '+380931234567',
  },
  {
    id: '4',
    name: 'Анна Мельник',
    number: '+380991234567',
  },
  {
    id: '5',
    name: 'Андрій Бондаренко',
    number: '+380631234567',
  },])

})

useEffect(()=>{
  localStorage.setItem("information", JSON.stringify(contacts))
},[contacts])


return(
    <ContactContext.Provider value={{contacts, setContacts, filter, setFilter}}>
        {children}
    </ContactContext.Provider>
)
}