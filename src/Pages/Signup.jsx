import Create from "../img/create.png";
import rightbox from "../img/rightbox.png";
import mailadd from "../img/mailadd.png";
import lock from "../img/lock.png";
import user from "../img/user.png";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  let navigate = useNavigate();
  return (
    <div className="bg-gray-200 h-screen">
      <div className="pt-15">
        <div className=" w-120 rounded-xl mx-auto  h-120 border-2 bg-white border-orange-600">
          <div className="flex  bg-orange-500 pb-4 pt-4 items-center justify-center">
            <img className="w-12 h-10" src={Create} alt="" />
            <h1 className="font-bold text-4xl text-center text-white">
              Create <span className="text-orange-300">Account</span>
            </h1>
          </div>
          <p className="text-left w-110 mx-4 pt-3">
            Create your account and enjoy a shopping experience &
             Get access to exclusive deals.
          </p>
          <form className="flex flex-col gap-5 mt-4 w-100 mx-4">
            <div className="flex  items-center bg-white py-1.5 px-2 w-110 rounded-lg outline-none border-2 border-gray-200">
              <img className="w-4 h-4" src={user} alt="" />
              <input
                className="pl-2 outline-none w-90"
                type="text"
                placeholder="Enter Your Name"
              />
            </div>

            <div className="flex  items-center bg-white py-1.5 px-2 w-110 rounded-lg outline-none border-2 border-gray-200">
              <img className="w-4 h-4" src={mailadd} alt="" />
              <input
                className="pl-2 outline-none w-90"
                type="email"
                name="Mail Id"
                placeholder="Enter Email Address"
                id=""
                required
              />
            </div>

            <div className="flex  items-center bg-white py-1.5 px-2 w-110 rounded-lg outline-none border-2 border-gray-200">
              <img className="w-4 h-4" src={lock} alt="" />
              <input
                className="pl- outline-none w-90"
                type="password"
                name=""
                placeholder="Enter Password"
                id=""
                required
              />
            </div>
          </form>
          <div className="flex mx-6">
            <input className="cursor-pointer" type="checkbox" name="" id="" />
            <p className="pl-1 pt-2 pb-2">
              I agree to the Terms & Conditions and Policy.
            </p>
          </div>
          <button  onClick={() => {
                navigate("/login");
              }} className="cursor-pointer w-109 text-white bg-orange-500 px-4 py-1.5 rounded-md mx-5  font-bold">
            Create New Account
          </button>
          <p className="mx-5 py-2">Already Have An Account?</p>
          <div className="flex items-center justify-center text-center w-109 px-4 py-1.5 rounded-md mx-5 border-2 border-gray-400 font-bold">
            <img className="w-4 h-4" src={rightbox} alt="" />
            <button
              onClick={() => {
                navigate("/login");
              }}
              className="pl-2 cursor-pointer"
            >
              Login Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
