import { TbSquareRoundedLetterR } from "react-icons/tb";
import { useLoaderData } from "react-router";
import AppointmentCard from "../AppointmentCard/AppoinmentCard";

const LawyerDetails=()=>{
   
    const lawyerData=useLoaderData();
    console.log(lawyerData);
    const {id,name,image,experience,license_number,availability,speciality,fee}=lawyerData;
    return <>
    <div className="max-w-7xl mx-auto px-20 ">
        <div className="max-w-full text-center space-y-2 mx-auto p-10 py-8 my-4 bg-gray-200 rounded-3xl">
            <h1 className="text-2xl font-bold ">Lawyer’s Profile Details</h1>
            <h2>Specialized in Bangladesh's key legal areas from RMG compliance to cyber laws, our bilingual (Bangla/English) lawyers combine local expertise with strategic counsel. With proven courtroom success and transparent BDT fees, they deliver tailored solutions for your unique needs. Excellence and clarity define every representation.</h2>
        </div>
        <div>
             <div className='flex justify-between border-2 my-10 border-green-500 shadow-sm p-3 rounded-lg items-center gap-4 '>
                        <div className='p-1 bg-green-100 rounded-2xl'>
                            <img className='max-w-45 rounded-lg h-40 object-cover' src={image} alt="" />
                        </div>
                        <div className='flex-1  space-y-2'>
                            <div className='flex  gap-1 '>
                                
                                <p className='text-blue-600 rounded-3xl bg-sky-100 px-8 py-2'>{experience}+ experience</p>
                            </div>
                             <div className='flex flex-col  gap-2'>
                                <div>
                                <h3 className='text-xl font-bold'>{name}</h3>

                                </div>
                                <div className="flex flex-row gap-4">
                                <p>{speciality}</p>
                                <p className='flex items-center'><TbSquareRoundedLetterR size={16}></TbSquareRoundedLetterR>License No: BD{license_number}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                <strong>Availability</strong> 
                                    {
                                        availability.map((avilableDay,index)=><p className="text-amber-600 border-1 border-amber-500 px-4 bg-amber-50 py-1 rounded-2xl">{avilableDay}</p>)
                                    }
                                </div>
                                <div>
                                    <p> <strong className="text-lg space-x-2 font-medium">Consultation Fee:</strong><span className="text-green-700">Tk:{fee}</span></p>
                                </div>
                            </div>
                            
                        </div>
            
                    </div>
        </div>
        <AppointmentCard id={id} lawyerData={lawyerData}   availability={availability}></AppointmentCard>
        
    </div>
    
    </>
}
export default LawyerDetails;