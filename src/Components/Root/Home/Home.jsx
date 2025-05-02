import Banner from '../../Banner/Banner';
import Lawyers from '../../Lawyers/Lawyers';
import { ToastContainer } from 'react-toastify';
import CountUpAnimation from '../../CountUpAnimationCard/CountUpAnimation';
import { useLoaderData } from 'react-router';

const Home = () => {
    const {lawyers }=useLoaderData();

    return (
        <div className='font-mulish' >
            <Banner></Banner>
            <Lawyers Lawyers={lawyers}></Lawyers>
            <CountUpAnimation></CountUpAnimation>
        </div>
    );
};

export default Home;