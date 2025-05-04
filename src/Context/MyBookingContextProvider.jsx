import React, { useState } from 'react';
import MyBookingsContext from './MyBookingContext';
import { toast } from 'react-toastify';


const MyBookingContextProvider = ({children}) => {
    const [bookingLawyerData, setBookingLawyerData] = useState(()=>{
      const stored=localStorage.getItem("bookingLawyerData");
      return stored ? JSON.parse(stored):[];
    });
    const [selectedIds,setSelectedIds]=useState(()=>{
      const stored=localStorage.getItem("selectedIds");
      return stored ? JSON.parse(stored):[];
    });
    const alreadyAddedNotify=()=>toast.error("your appointment already schedule");
    const appointmentAddedNotify=()=>toast.success("your appointment is added");
    const appointmentsCancelNotify=()=>toast.error("your appointment is canceled");
    const addBooking = (lawyer) => {
      const toastId = `booking-${lawyer.id}`;
        if(!selectedIds.includes(lawyer.id)){
          const updatedData=[...bookingLawyerData,lawyer];
          const updatedIds=[...selectedIds,lawyer.id]
            setBookingLawyerData(updatedData);
              setSelectedIds(updatedIds);
              toast.success("your appointment is added",{toastId});

          localStorage.setItem('bookingLawyerData', JSON.stringify(updatedData));
          localStorage.setItem('selectedIds', JSON.stringify(updatedIds));

      }else{
        toast.dismiss(toastId); 
        alreadyAddedNotify()

      }
    }
     
       const handleRemove=(id)=>{
        const updatedLawyer=bookingLawyerData.filter((item=>item.id !==id));
        const updatedIds = selectedIds.filter(selectedId => selectedId !== id);
        setBookingLawyerData(updatedLawyer);
        setSelectedIds(updatedIds);
        
        localStorage.setItem('bookingLawyerData', JSON.stringify(updatedLawyer));
        localStorage.setItem('selectedIds', JSON.stringify(updatedIds));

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