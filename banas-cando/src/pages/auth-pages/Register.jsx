import React, { useState } from 'react'
import InputFields from '../../components/InputFields'
import { useNavigate } from "react-router-dom";
import SubmitButton from '../../components/SubmitButton';

let registerUsername = "";
let registerEmail = "";
let registerPassword = "";
let registerConfirmPassword = "";

const Register = () => {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

    const handleRegister = (event) => {
        event.preventDefault();

        if (!registerUsername || !registerPassword || !registerEmail) {
            alert('fill the blank.');
            return;
        }
        
        if (!strongPasswordRegex.test(registerPassword)) {
            setError(
                "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
            );
            return;
        } else {
            setError("");
        }
        

        localStorage.setItem('registeredUsername', registerUsername);
        localStorage.setItem('registeredEmail', registerEmail);
        localStorage.setItem('registeredPassword', registerPassword);

        if (registerPassword === registerConfirmPassword) {
            alert('Registration successful!');

            // go to login page
            navigate('/login');
        } else {
            alert("password does not match to confirm password")
        }

    }

    return (
        <>
            <div className='h-[100vh] flex items-center bg-gray-100'>
                {/* container */}
                <div className='container max-w-[1280px] w-[90%] mx-auto'>
                    {/* main box */}
                    <div className='main-box max-w-[500px] bg-[white] shadow-lg w-[100%] px-[40px] py-[30px] justify-self-center rounded-[10px]'>
                        {/* logo box */}
                        <div className='logo mb-[40px]'>
                            <img src='https://play-lh.googleusercontent.com/45UJx1shtnCRFIV7LUswG6vmUP2fkthjZyVTaFuUI3LT6KXKoZ5lZVoh75hi5T8mkQ'
                                alt='logo' className='max-w-[90px] mb-[10px] w-[100%] justify-self-center' />
                            <h1 className='text-[27px] text-center font-[700] leading-[33px]'>Welcome <br /> Banas CANDO</h1>
                        </div>

                        <form onSubmit={handleRegister}>
                            {/* for imput field */}
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-[20px]'>
                                <InputFields placeholder="UserName" onChange={(e) => (registerUsername = e.target.value)} type="text" />
                                <InputFields placeholder="Email" onChange={(e) => (registerEmail = e.target.value)} type="email" />
                                <InputFields placeholder="Password" onChange={(e) => (registerPassword = e.target.value)} type="password" />
                                <InputFields placeholder="Confirm Password" onChange={(e) => (registerConfirmPassword = e.target.value)} type="password" />
                            </div>

                            {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}
                            
                            <div className='text-center mt-[10px] mb-[15px] flex justify-between'>
                                <a className='text-[14px]' href='#'>Forgot Password?</a>
                                <p onClick={() => { navigate("/") }} className='cursor-pointer text-[14px]'>Login</p>
                            </div>

                            {/* for button */}
                            <SubmitButton type="submit" label="SIGNUP" />
                        </form>

                        <div className='text-center mt-[35px]'>
                            <p className='mb-[5px] text-[12px]'>VERSION 24.11.14 Date:14-Nov-2024</p>
                            <p className='text-[grey] text-[12px]'>Developed by Delta infosoft Pvt Ltd. Ahmedabad.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Register
