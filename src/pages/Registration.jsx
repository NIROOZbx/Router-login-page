import { useNavigate } from "react-router-dom"
import './style.css'


function RegistrationPage(){

const navigate=useNavigate()

return (
    <> 
    <h1>Register</h1>
    <label htmlFor="">Username</label>
    <br></br>
    <br></br>
    <input type="text" placeholder="Enter a username"/>
    <br></br>
    <br></br>
    <label htmlFor="">Password</label>
    <br></br>
    <br></br>
    <input type="password" placeholder="Enter password"/>
    <br></br>
    <br></br>
    <button onClick={()=>navigate('/login')}>Register</button>

    </>
)

}

export default RegistrationPage