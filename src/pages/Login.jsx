import { Eye, EyeOff } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Bg from '../assets/images/bg.jpeg'
import toast, { Toaster } from 'react-hot-toast';

const Login = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)


    const navigate = useNavigate()
    const funcLogin = (e) => {
        if (userName === "Efsane" && password === "hesenova") {
            toast.success('Xoş gəldin, User!', {
                duration: 1500,
            });

            setTimeout(() => {
                navigate('/home');
            }, 1500);
        }
        else {
            toast.error('Məlumatları düzgün daxil et!');
        }
    }



    return (
        <>
            <Toaster position="top-center" />
            <div>
                <div className="container">
                    <div className='login'>
                        <div className="images mt-5 me-5">
                            <img src={Bg} alt="" />
                        </div>
                        <div className="login-box mt-5">
                            <div className="icon mb-5 mt-0">
                                <i style={{ fontSize: "36px" }} className="fa-regular fa-user"></i>
                            </div>
                            <div className="input-group mb-3" style={{ width: "80%" }}>
                                <input onChange={(e) => setUserName(e.target.value)} type="text" placeholder="Enter Username" name="uname" className="form-control" required />
                            </div>
                            <div className="input-group mb-3" style={{ width: "80%" }}>
                                <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} placeholder="Enter Password" name="psw" className="form-control" aria-describedby="button-addon2" required />
                                <button className="btn btn-outline-secondary" type="button" id="button-addon2">
                                    <span className="icon"
                                        onClick={() => {
                                            setShowPassword(!showPassword);
                                        }}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </span>
                                </button>
                            </div>


                            <button className='login-btn mt-2' onClick={funcLogin} type="submit">Login</button>
                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default Login


