import React, { useState } from 'react';
import MyBookingsContext from './MyBookingContext';

const MyBookingContextProvider = ({children}) => {
    const [bookingLawyerData, setBookingLawyerData] = useState([]);
    const [selectedIds,setSelectedIds]=useState([]);

    const addBooking = (lawyer) => {
        if(!selectedIds.includes(lawyer.id)){
            setBookingLawyerData(prev => [...prev, lawyer]);
            setSelectedIds([...selectedIds,lawyer.id]);}
        else{
            window.alert("This lawyer is already booked!");
          }
        }
     
      const handleRemove=(id)=>{
        const updateLawyer=bookingLawyerData.filter((item=>item.id !==id));
        setBookingLawyerData(updateLawyer);
        const updatedIds = selectedIds.filter(selectedId => selectedId !== id);
        setSelectedIds(updatedIds);
      }
    return (
        <MyBookingsContext.Provider value={{bookingLawyerData,addBooking ,handleRemove}}>
            {children}
        </MyBookingsContext.Provider>
    );
};

export default MyBookingContextProvider;