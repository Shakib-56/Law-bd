import { useEffect, useState } from "react";
import { BsExclamationSquare } from "react-icons/bs";
import { DiVim } from "react-icons/di"
import { Link } from "react-router"

const AppointmentCard=({availability})=>{
    const [Avilable,setAvilable]=useState(false)
    const today= new Date();

    let localeDate = today.toDateString();
    const newDate=localeDate.slice(0,3) +"day";

    useEffect(() => {
       
        if(availability.length>0){
            setAvilable(true);
        }else{
            setAvilable(false)
        }
      }, [availability]);

    

    
    return (<div>
            <div className="border-2  p-6 my-4 rounded-3xl border-green-600">
                <div className="text-center  border-b-2 py-4 border-dashed border-gray-300">
                    <h2 className="text-2xl font-bold">Book an Appointment</h2>
                </div>
                <div className="flex justify-between border-b-1 border-gray-300 p-2">
                    <p className="text-xl font-medium">Availability</p>
                    <p>{Avilable? (<p className="bg-green-100 rounded-3xl px-10 py-2 border-1 border-green-400 text-green-400">Lawyer  Available Today</p>):(<p>Lawyer is not Avilable</p>)}</p>
                </div>
                <p className="text-amber-400 bg-amber-100 p-2 rounded-2xl text-center flex items-center gap-2  my-4"><BsExclamationSquare />
                Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                <div className="text-center">
                    <button className="px-80  py-2 bg-green-700 text-white rounded-3xl"><Link to={"/my-bookings"}>Book Appointment Now</Link></button>
                </div>
            </div>
    </div>)

}

export default AppointmentCard