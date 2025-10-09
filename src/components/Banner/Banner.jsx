import { FaGooglePlay } from "react-icons/fa6";
import heroBg from '../../assets/hero.png'
const Banner = () => {
    return (
        <div className="">
            <div className="my-5 max-w-3xl mx-auto">
                <h1 className="text-center text-[4rem] font-bold">
                    We Build
                    <br />
                    <span className="primary-color">Productive</span> Apps
                </h1>
                <p className="text-[#627382] text-center mt-4">
                    At HERO STORE, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.
                </p>
                <div className="flex justify-center gap-5 mt-5">
                    <a href="https://play.google.com/" target="_blank" className="btn btn-outline"><FaGooglePlay></FaGooglePlay> Goggle Play</a>
                    <a href="https://www.apple.com/app-store/" target="_blank" className="btn btn-outline"><FaGooglePlay></FaGooglePlay> App Store</a>
                </div>
            </div>
            <div className="flex w-full flex-col justify-center items-center">
                <img className="w-1/3" src={heroBg} alt="" />
                <div className="primary-bg w-full p-10 md:p-20">
                    <h2 className="text-[3rem] text-white text-center font-bold">Trusted by Millions, Built for You</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 my-10 gap-5 md:gap-2.5">   
                        <div className="flex gap-3 flex-col items-center justify-center">
                            <h2 className="text-xs text-white">Total Downloads</h2>
                            <h1 className="text-white font-bold text-[2.5rem]">29.6M</h1>
                            <p className="text-xs text-white">21% more than last month</p>
                        </div>
                        <div className="flex gap-3 flex-col items-center justify-center">
                            <h2 className="text-xs text-white">Total Reviews</h2>
                            <h1 className="text-white font-bold text-[2.5rem]">907k</h1>
                            <p className="text-xs text-white">56% more than last month</p>
                        </div>
                        <div className="flex gap-3 flex-col items-center justify-center">
                            <h2 className="text-xs text-white">Active Apps</h2>
                            <h1 className="text-white font-bold text-[2.5rem]">50+</h1>
                            <p className="text-xs text-white">32 more launch</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;