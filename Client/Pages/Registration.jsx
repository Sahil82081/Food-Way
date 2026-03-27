import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../src/style/Registration.css'
import { toast } from 'react-toastify';
import { host } from '../URL/urls'
function Registration() {
    const navigate = useNavigate()
    const [userdata, setUserdata] = useState({
        firstname: "",
        lastname: "",
        email: "",
        dob: "",
        password: "",
        contact: "",
        gender: "Male"
    })

    const handeChanges = (e) => {
        const name = e.target.name
        const value = e.target.value
        setUserdata((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmission = async(e) => {
        e.preventDefault()
        try {
            const response = await fetch(`${host}api/register`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userdata),
            });

            console.log(response.status);

            if (response.status === 401) {
                toast.warning("User is Already Exist"); 
                return;
            }

            const data = await response.json();
            localStorage.setItem('usertoken', data.token);
            localStorage.setItem('UserInloggned', true)
            toast.success(data.message);
            console.log(data);
            navigate('/');
        } catch (error) {
            console.error('Error:', error);
            
        }
    }

    return (
        <>
        <h1>Registration</h1>
            <div className="main">
                <div className='resgister_img'>
                    <img src="./form.png" />
                </div>
                <form onSubmit={handleSubmission}>
                    <label htmlFor="first">First Name:</label>
                    <input type="text"
                        id="first"
                        name="firstname"
                        onChange={handeChanges}
                        value={userdata.firstname}
                        placeholder="Enter your first name" required />

                    <label htmlFor="last">Last Name:</label>
                    <input type="text"
                        id="last"
                        name="lastname"
                        onChange={handeChanges}
                        value={userdata.lastname}
                        placeholder="Enter your last name" required />

                    <label htmlFor="email">Email:</label>
                    <input type="email"
                        Fid="email"
                        name="email"
                        onChange={handeChanges}
                        value={userdata.email}
                        placeholder="Enter your email" required />

                    <label htmlFor="dob">Date of Birth:</label>
                    <input type="date"
                        id="dob" name="dob"
                        onChange={handeChanges}
                        value={userdata.dob}
                        placeholder="Enter your DOB" required />

                    <label htmlFor="password">Password:</label>
                    <input type="password"
                        id="password"
                        name="password"
                        onChange={handeChanges}
                        value={userdata.password}
                        placeholder="Enter your password"
                    />
                    <label htmlFor="mobile">Contact:</label>
                    <input type="text"
                        id="mobile"
                        name="contact"
                        onChange={handeChanges}
                        value={userdata.contact}
                        placeholder="Enter your Mobile Number" required
                        maxLength="10" />
                    <label htmlFor="gender">Gender:</label>
                    <select id="gender"
                        name="gender"
                        onChange={handeChanges}
                        value={userdata.gender}
                        required>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                    <div className="wrap">
                        <button type="submit">
                            Submit
                        </button>
                    </div>
                </form>
            </div>


        </>
    )


}
export default Registration