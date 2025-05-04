import {  useContext, useEffect, useState } from "react";
import { BsExclamationSquare } from "react-icons/bs";
import { Link,  Navigate,  useNavigate } from "react-router"
import MyBookingContextProvider from "../../Context/MyBookingContextProvider";
import { ToastContainer } from "react-toastify";
import MyBookingsContext from "../../Context/MyBookingContext";

const AppointmentCard=({availability ,lawyerData})=>{
    const [Avilable,setAvilable]=useState(false)
    const today= new Date();
    const {addBooking}=useContext(MyBookingsContext);

    let localeDate = today.toLocaleDateString("en-US", { timeZone: "Asia/Dhaka" });
    const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dateObj = new Date(localeDate);
    const weekday = weekdays[dateObj.getDay()];
    console.log(weekday);

    const navigate = useNavigate();

    // No page reload, just SPA routing
    
   
  const handleBooking = () => {
    addBooking(lawyerData)
    navigate("/my-bookings",{ state: { lawyerData } });

  };
 

  useEffect(() => {
    if (availability.length !== 0) {
        const isAvailable = availability.some(day => day === weekday);
        setAvilable(isAvailable);
    } else {
        setAvilable(false);
    }
}, [availability, weekday]);


   

    
    return (<div>
            <div className="border-2  p-6 my-4 rounded-3xl border-green-600">
                <div className="text-center  border-b-2 py-4 border-dashed border-gray-300">
                    <h2 className="text-2xl font-bold">Book an Appointment</h2>
                </div>
                <div className="flex justify-between border-b-1 border-gray-300 p-2">
                    <p className="text-xl font-medium">Availability</p>
                    {/* <p>{Avilable? <><div className="bg-green-100 rounded-3xl px-10 py-2 border-1 border-green-400 text-green-400">Lawyer  Available Today</div></>:<><div>Lawyer is not Avilable</div></>}</p> */}
                    {Avilable?<><p className="px-20 bg-green-100 rounded-2xl text-green-700">Lawyer  Available Today</p></> :<><p className="px-20 bg-red-100 rounded-2xl text-red-700">Not avilable</p></>}
                </div>
                <p className="text-amber-400 bg-amber-100 p-2 rounded-2xl text-center flex items-center gap-2  my-4"><BsExclamationSquare />
                Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                <div className="text-center">
                    <button onClick={()=>{
                        handleBooking()
                        }} className="px-80  py-2 bg-green-700 cursor-pointer text-white rounded-3xl">Book Appointment Now</button>
                </div>
            </div>
    </div>)

}

export default AppointmentCard