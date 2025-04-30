import Banner from '../../Banner/Banner';
import { useLoaderData } from 'react-router';
import Lawyers from '../../Lawyers/Lawyers';
import { ToastContainer } from 'react-toastify';
import CountUpAnimation from '../../CountUpAnimationCard/CountUpAnimation';

const Home = () => {
    const lawyers=useLoaderData();

   

    return (
        <div className='font-mulish' >
            <Banner></Banner>
            <Lawyers  Lawyers={lawyers}></Lawyers>
            <CountUpAnimation></CountUpAnimation>
        </div>
    );
};

export default Home;