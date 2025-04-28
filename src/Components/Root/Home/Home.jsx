import Banner from '../../Banner/Banner';
import { useLoaderData } from 'react-router';
import Lawyers from '../../Lawyers/Lawyers';

const Home = () => {
    const lawyers=useLoaderData();
    console.log(lawyers);

   

    return (
        <div >
            <Banner></Banner>
            <Lawyers  Lawyers={lawyers}></Lawyers>
            
        </div>
    );
};

export default Home;