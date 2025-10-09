import { NavLink } from "react-router";
import useApps from "../../hooks/useApps";
import AppCard from "../AppCard/AppCard";
import Loader from "../Loader/Loader";


const TrendingApps = () => {
    const {apps, loading} = useApps()
    if(loading){
        return <Loader></Loader>
    }

    const trendingApps = apps.slice(0,8)

    return (
        <div className="my-10 md:my-20">
            <h1 className="text-center text-[2rem] font-bold">Trending Apps</h1>
            <p className="text-center my-3 text-xl text-[#627382]">Explore All Trending Apps on the Market developed by us</p>
            <div className="my-7 grid grid-cols-1 md:grid-cols-2 gap-3 lg:grid-cols-4 p-4">
                {
                    trendingApps.map(app => <AppCard app={app} key={app.id}></AppCard>)
                }
            </div>
            <div className="flex justify-center">
                <NavLink to={'/apps'}  className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white font-semibold"> See All</NavLink>
            </div>
        </div>
        
    );
};

export default TrendingApps;