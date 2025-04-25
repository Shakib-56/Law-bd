import React from 'react';
import Banner from '../../Banner/Banner';
import { useLoaderData } from 'react-router';
import Lawyers from '../../Lawyers/Lawyers';

const Home = () => {
    const data=useLoaderData();
    console.log(data);
    return (
        <div >
            <Banner></Banner>
            <Lawyers Lawyers={data.lawyers}></Lawyers>
            
        </div>
    );
};

export default Home;