import Create from "../img/create.png";
import right from "../img/right.png";
import mailadd from "../img/mailadd.png";
import lock from "../img/lock.png";
import go from "../img/go.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  let navigate = useNavigate();
  return (
    <div>
      <div className="bg-gray-200 h-screen">
        <div className="pt-22">
          <div className=" w-110 rounded-xl mx-auto  h-98 border-2 bg-white border-orange-600">
            <div className="flex  bg-orange-500 pb-3 pt-3 items-center pr-50 pl-10">
              <img className="w-14 h-14" src={Create} alt="" />
              <div className="pl-3">
                <h1 className="font-bold text-3xl text-white">Login</h1>
                <p className="text-orange-300 font-semibold">Welcome Back!</p>
              </div>
            </div>

            <form className="flex flex-col gap-5 mt-4 w-100 mx-4">
              <div className="flex  items-center bg-white py-1.5 px-2 w-100 rounded-lg outline-none border-2 border-gray-200">
                <img className="w-4 h-4" src={mailadd} alt="" />
                <input
                  className="pl-2 outline-none w-80"
                  type="email"
                  name="Mail Id"
                  placeholder="Enter Email Address"
                  id=""
                  required
                />
              </div>

              <div className="flex  items-center bg-white py-1.5 px-2 w-100 rounded-lg outline-none border-2 border-gray-200">
                <img className="w-4 h-4" src={lock} alt="" />
                <input
                  className="pl-2 outline-none w-80"
                  type="password"
                  name=""
                  placeholder="Enter Password"
                  id=""
                  required
                />
              </div>
            </form>
            <div className="flex items-center justify-between w-103">
              <div className="flex mx-6 pt-2">
                <input type="checkbox" name="" id="" />
                <p className="pl-1 pt-2 pb-2">Remember Me</p>
              </div>
              <p className="text-orange-400 font-semibold hover:text-orange-600 cursor-pointer pt-2">
                Forgot Password?
              </p>
            </div>

            <div className="flex bg-orange-500  items-center justify-center text-center w-100 px-4 py-1.5 mt-2 rounded-md mx-4 font-bold">
              <button
                onClick={() => {
                  navigate("/");
                }}
                className="pr-2 text-white"
              >
                Login
              </button>
              <img className="w-6 h-6 color mt-1" src={right} alt="" />
            </div>
            <p className="text-center pt-4 font-semibold">
              -----------------------------OR-----------------------------
            </p>
            <div className="flex items-center text-sm mx-10">
              <p
                onClick={() => {
                  navigate("/signup");
                }}
                className="py-2 text-center font-semibold mt-1"
              >
                Don't Have An Account?
                <span className="hover:text-orange-600 cursor-pointer text-orange-500 underline pl-1.5 ">
                  Create New Account
                </span>
              </p>
              <img
                className="hover:text-orange-600 cursor-pointer h-5 w-7 mt-1.5"
                src={go}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
