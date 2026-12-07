import { useNavigate } from "react-router-dom"

function SecondPage(){
     const navigate = useNavigate()
    return(
       
        <>
        <h1>Second Page</h1>
        <button type="button" onClick={()=>navigate(-1)}>back</button>
        </>
    )
}
export default SecondPage