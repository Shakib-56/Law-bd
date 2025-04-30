import React, { useState } from 'react';
import MyBookingsContext from './MyBookingContext';
import { toast } from 'react-toastify';

const MyBookingContextProvider = ({children}) => {
    const [bookingLawyerData, setBookingLawyerData] = useState([]);
    const [selectedIds,setSelectedIds]=useState([]);
    const alreadyAddedNotify=()=>toast.error("your appointment already schedule");
    const appointmentAddedNotify=()=>toast.success("your appointment is added");
    const appointmentsCancelNotify=()=>toast.error("your appointment is canceled")
    const addBooking = (lawyer) => {
        if(!selectedIds.includes(lawyer.id)){
            setBookingLawyerData(prev => [...prev, lawyer]);
            setSelectedIds([...selectedIds,lawyer.id]);


      }else{
        alreadyAddedNotify();
      }
    }
     
      const handleRemove=(id)=>{
        const updateLawyer=bookingLawyerData.filter((item=>item.id !==id));
        setBookingLawyerData(updateLawyer);
        const updatedIds = selectedIds.filter(selectedId => selectedId !== id);
        setSelectedIds(updatedIds);
      }


    return (
        <MyBookingsContext.Provider value={
        {bookingLawyerData,
        appointmentAddedNotify,
        addBooking 
        ,handleRemove ,
        alreadyAddedNotify,
        appointmentsCancelNotify,
        }}>
            {children}
        </MyBookingsContext.Provider>
    );
};

export default MyBookingContextProvider;