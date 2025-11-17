import React, { useState } from "react";

//context 
class AuthContext {
    setStrategy(strategy) {
        this.strategy = strategy;
    }

    execute(data) {
        if (!this.strategy) throw new Error("Strategy not set!");
        this.strategy.execute(data);
    }
}

//auth interface 
class AuthStrategy {
    execute(data) {
        throw new Error("Method not implemented");
    }
}


//login with email
class EmailLogin extends AuthStrategy {
    execute(data) {
        console.log("Logging in with Email:", data.email);
        // Call your login API here
    }
}
//login with google account
class GoogleLogin extends AuthStrategy {
    execute() {
        console.log("Logging in with Google");
        // Call Google login API
    }
}

// registration with an Email 
class EmailRegister extends AuthStrategy {
    execute(data) {
        console.log("Registering with Email:", data.email);
        // Call your registration API here
    }
}


//registration with google account
class GoogleRegister extends AuthStrategy {
    execute() {
        console.log("Registering with Google");
        // Call Google registration API
    }
}



const Login = () => {
     
    //creating object 
    const auth = new AuthContext(); 


    //use states
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [status,setStatus] = useState("login")

    // handleEmailLogin function
    const handleEmailLogin = () =>{
        auth.setStrategy(new EmailLogin());
        auth.execute({ email, password });
    }

    // handleGoogleLogin function
    const handleGoogleLogin =() =>{
        auth.setStrategy(new GoogleLogin());
        auth.execute();
    }

    // handleEmailRegister function
    const handleEmailRegister=()=>{
        auth.setStrategy(new EmailRegister());
        auth.execute({ email, password });
    }

    // handleGoogleRegister function
    const handleGoogleRegister =()=>{
        auth.setStrategy(new GoogleRegister());
        auth.execute();
    }

    return (
        <div className="container flex justify-center items-center   mx-auto  ">
            <div className="w-[50%] px-5 py-5 mx-auto mt-40 rounded border ">
                 <h1 className="font-bold text-3xl mb-6">Welcome to </h1>

                 <div className="flex flex-col">
                      <input className="border my-2 py-2 px-4 outline-none rounded" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                      <input className="border my-2 py-2 px-4 outline-none rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                 </div>

                 <div className="flex my-1 justify-between">
                     {status === "login" && (
                         <>
                     <button className="bg-blue-800 text-white rounded px-2 py-2 hover:bg-blue-400" onClick={handleEmailLogin}>Login with Email</button>
                     <button className="bg-blue-800 text-white rounded px-2 py-2 hover:bg-blue-400" onClick={handleGoogleLogin}>Login with Google</button>
                     </>)}
                 </div>
              

                  <div className="flex justify-between">
                      {status === "signup" && (
                         <>
                           <button className="bg-blue-800 text-white rounded px-2 py-2 hover:bg-blue-400" onClick={handleEmailRegister}>Register with Email</button>
                           <button className="bg-blue-800 text-white rounded px-2 py-2 hover:bg-blue-400" onClick={handleGoogleRegister}>Register with Google</button>
                         </>
                       )}
                 </div>
                    <div>
                        {status === "login" && (
                         <>
                          <p className="mt-1" onClick={() => setStatus("signup")}>No account? register</p>
                         </>
                       )}
                 </div>
                   <div>
                        {status === "signup" && (
                         <>
                          <p className="mt-2" onClick={() => setStatus("login")}>Already have an account? login</p>
                         </>
                       )}
                 </div>
            </div>

        </div>
    );
};

export default Login;