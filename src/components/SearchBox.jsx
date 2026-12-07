import { useContext } from "react"
import { ContactContext } from "../context/ContactContext"
function SearchBox(){
    
    const {filter, setFilter} = useContext(ContactContext)
    const handleChange = (evt)=>{
        setFilter(evt.target.value)
    }

    return(

        <input onChange={handleChange} value={filter} type="text" placeholder="Search contact name" />
    )
}
export default SearchBox