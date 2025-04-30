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
            <div>
            {lawyers.length>0?(<Lawyers Lawyers={lawyers}></Lawyers>):(<div className='text-center mx-auto'>
                <span className="loading loading-bars loading-xs"></span>
                <span className="loading loading-bars loading-sm"></span>
                <span className="loading loading-bars loading-md"></span>
                <span className="loading loading-bars loading-lg"></span>
                <span className="loading loading-bars loading-xl"></span>
            </div>)}
            </div>
            <CountUpAnimation></CountUpAnimation>
        </div>
    );
};

export default Home;