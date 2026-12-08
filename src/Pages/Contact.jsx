import locate from "../img/locate.png";
import time from "../img/time.png";
import mail from "../img/mail.png";
import phone from "../img/phone.png";
import subject from "../img/subject.png";
import message from "../img/message.png";
import right from "../img/right.png";
import mailadd from "../img/mailadd.png";
import user from "../img/user.png";
import insta from "../img/insta.png";
import github from "../img/github.png";
import linkedin from "../img/linkedin.png";
import youtube from "../img/youtube.jpeg";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  let navigate = useNavigate();
  return (
    <div className="h-187 rounded-b-2xl bg-gray-200 rounded-t-2xl m-4">
      <h1 className="font-bold text-lg text-center text-orange-500">
        ──── Contact Us ────
      </h1>
      <h2 className="font-bold text-4xl text-center">
        Get In <span className="text-orange-500">Touch</span>
      </h2>
      <p className="font-semibold text-sm text-center w-140 pt-1 mx-auto text-gray-500">
        Have a Question, suggestion or just want to say hello? We'd love to hear
        from you. Feel free to reach out to us anytime!
      </p>

      <div className="flex gap-5 pt-4 px-2">
        <div className="w-1/3 h-150 bg-white ml-2 rounded-xl p-4">
          <p className="font-semibold text-md text-orange-500">Get In Touch</p>
          <h1 className="font-bold text-lg">Contact Information</h1>
          <p className="text-gray-500">
            You can reach us through any of the following channels. We're always
            here to help!
          </p>
          <div className="flex pl-2 pt-2">
            <div>
              <img
                className="bg-orange-500 p-2 rounded-full"
                src={locate}
                alt=""
              />
            </div>
            <div className="pl-2">
              <h2 className="font-bold">Our Location</h2>
              <p className="text-gray-500">Nagpur,Maharashtra</p>
              <p className="text-gray-500">India-440010</p>
            </div>
          </div>
          <p className="pl-13 text-gray-400">─────────────────────────────</p>
          <div className="flex pl-2">
            <div>
              <img
                className="bg-orange-500 p-2 rounded-full"
                src={phone}
                alt=""
              />
            </div>
            <div className="pl-2">
              <h2 className="font-bold">Phone Number</h2>
              <p className="text-gray-500">+91 9423XXXXXX</p>
              <p className="text-gray-500">(Mon-Sat, 9:00 AM - 6:00 PM)</p>
            </div>
          </div>
          <p className="pl-13 text-gray-400">─────────────────────────────</p>

          <div className="flex pl-2">
            <div>
              <img
                className="bg-orange-500 p-2 rounded-full"
                src={mail}
                alt=""
              />
            </div>
            <div className="pl-2">
              <h2 className="font-bold">Email Address</h2>
              <p className="text-gray-500">info@mywebsite.com</p>
              <p className="text-gray-500">(We'll reply within 24 hours)</p>
            </div>
          </div>

          <p className="pl-13 text-gray-400">─────────────────────────────</p>
          <div className="flex pl-2">
            <div>
              <img
                className="bg-orange-500 p-2 rounded-full"
                src={time}
                alt=""
              />
            </div>
            <div className="pl-2">
              <h2 className="font-bold">Working Hours</h2>
              <p className="text-gray-500">Mon - Sat : 9:00 AM - 6:00 PM</p>
              <p className="text-gray-500">Sunday:Closed</p>
            </div>
          </div>
          <p className="pl-13 text-gray-400">─────────────────────────────</p>
          <h1 className="font-bold text-lg">Follow Us</h1>
          <div className="flex gap-4 pt-2">
            <img className="h-9 w-9 rounded-full" src={insta} alt="" />
            <img className="h-9 w-9 rounded-full" src={github} alt="" />
            <img className="h-9 w-9 rounded-full" src={linkedin} alt="" />
            <img className="h-10 w-10 rounded-full" src={youtube} alt="" />
          </div>
        </div>

        <div className="w-2/3 h-150 bg-white ml-2 rounded-xl p-4">
          <p className="font-semibold text-md text-orange-500">Send Message</p>
          <h1 className="font-bold text-2xl">Drop Us a Message</h1>
          <p className="font-semibold text-sm pt-1 pl-0.5 mx-auto text-gray-500">
            Fill out the form below and we'll get back to you as soon as
            possible
          </p>
          <div className="flex gap-15 pt-3">
            <div>
              <h1 className="font-bold p-2">
                First Name <span className="text-orange-500">*</span>
              </h1>
              <div className="flex  items-center bg-white py-1.5 px-2 w-90 rounded-lg outline-none border-2 border-gray-200">
                <img className="w-4 h-4" src={user} alt="" />
                <input
                  className="pl-2 outline-none w-90"
                  type="text"
                  placeholder="Enter First Name"
                />
              </div>
            </div>

            <div>
              <h1 className="font-bold p-2">
                Last Name<span className="text-orange-500">*</span>
              </h1>
              <div className="flex  items-center bg-white py-1.5 px-2 w-90 rounded-lg outline-none border-2 border-gray-200">
                <img className="w-4 h-4" src={user} alt="" />
                <input
                  className="pl-2 outline-none w-90"
                  type="email"
                  name="Mail Id"
                  placeholder="Enter Last Name"
                  id=""
                  required
                />
              </div>
            </div>
          </div>
          <h1 className="font-bold p-2 mt-4">
            Email Address<span className="text-orange-500">*</span>
          </h1>
          <div className="flex  items-center bg-white py-1.5 px-2 w-195 rounded-lg outline-none border-2 border-gray-200">
            <img className="w-4 h-4" src={mailadd} alt="" />
            <input
              className="pl-2 outline-none w-185"
              type="email"
              name="Mail Id"
              placeholder="Enter Email Address"
              id=""
              required
            />
          </div>
          <h1 className="font-bold p-2 mt-4">
            Subject<span className="text-orange-500">*</span>
          </h1>
          <div className="flex  items-center bg-white py-1.5 px-2 w-195 rounded-lg outline-none border-2 border-gray-200">
            <img className="w-4 h-4" src={subject} alt="" />
            <input
              className="pl-2 outline-none w-185"
              type="email"
              name="Mail Id"
              placeholder="Enter Subject"
              id=""
              required
            />
          </div>

          <h1 className="font-bold p-2 mt-4">
            Message<span className="text-orange-500">*</span>
          </h1>
          <div className=" flex  items-center bg-white py-1.5 px-2 w-195 rounded-lg outline-none border-2 border-gray-200">
            <img className="w-4 h-4 mb-5" src={message} alt="" />
            <textarea
              className="pl-2 outline-none w-185"
              type="email"
              name="Mail Id"
              placeholder="Type your message here..."
              id=""
              required
            />
          </div>

          <div className="flex bg-orange-500  items-center justify-center text-center w-195 px-4 py-2 mt-10 rounded-md font-bold">
            <button
              onClick={() => {
                navigate("/");
              }}
              className="pr-2 text-white"
            >
              Send Message
            </button>
            <img className="w-6 h-6 color mt-1" src={right} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
