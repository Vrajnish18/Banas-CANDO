import React, { useState } from 'react'
import SubmitButton from '../../components/SubmitButton'
import InputFields from '../../components/InputFields'
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [loginUsername, setLoginUsername] = useState('');
    const [loginPassword, setLoginPassword] = useState('');

    const handleLogin = (event) => {
        event.preventDefault();

        const registerUsername = localStorage.getItem('registeredUsername');
        const registerPassword = localStorage.getItem('registeredPassword');

        if (!registerUsername || !registerPassword) {
            alert('please do first register');

            // go to register page
            navigate("/register")
            return;
        }

        if (loginUsername === registerUsername && loginPassword === registerPassword) {
            alert('Login successful!');
            localStorage.setItem("token", "true");

            // go to home page
            navigate('/');
        } else {
            alert('Invalid username or password.');
            localStorage.setItem("token", "false");

            // go to login page
            navigate("/");
        }

    }
    return (
        <>
            <div className='h-[100vh] flex items-center bg-gray-100'>
                {/* container */}
                <div className='container max-w-[1280px] w-[90%] mx-auto'>
                    {/* main box */}
                    <div className='main-box max-w-[400px] bg-[white] shadow-lg w-[100%] px-[40px] py-[30px] justify-self-center rounded-[10px]'>
                        {/* logo box */}
                        <div className='logo mb-[40px]'>
                            <img src='https://play-lh.googleusercontent.com/45UJx1shtnCRFIV7LUswG6vmUP2fkthjZyVTaFuUI3LT6KXKoZ5lZVoh75hi5T8mkQ'
                                alt='logo' className='max-w-[90px] mb-[10px] w-[100%] justify-self-center' />
                            <h1 className='text-[27px] text-center font-[700] leading-[33px]'>Welcome <br /> Banas CANDO</h1>
                        </div>

                        <form onSubmit={handleLogin}>
                            {/* for imput field */}
                            <InputFields placeholder="UserName" onChange={(e) => setLoginUsername(e.target.value)} type="text" />
                            <InputFields placeholder="Password" onChange={(e) => setLoginPassword(e.target.value)} type="password" />

                            <div className='text-center mt-[10px] mb-[15px] flex justify-between'>
                                <a className='text-[14px]' href='#'>Forgot Password?</a>
                                <p onClick={() => { navigate("/register") }} className='cursor-pointer text-[14px]'>Signup</p>
                            </div>

                            {/* for button */}
                            <SubmitButton type="submit" label="LOGIN" />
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

export default Login
