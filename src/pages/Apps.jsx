import { useEffect, useState } from "react";
import AppCard from "../components/AppCard/AppCard";
import useApps from "../hooks/useApps";
import { Link } from "react-router";
import Loader from "../components/Loader/Loader";


const Apps = () => {
    const [search, setSearch] = useState('')
    const [searchLoading, setSearchLoading] = useState(false)
    const { apps, loading } = useApps()




    useEffect(() => {
        if (search.trim() === '') {
            setSearchLoading(false);
            return;
        }

        setSearchLoading(true);
        const searchLoadingT = setTimeout(() => {
            setSearchLoading(false);
        }, 500); 

        return () => clearTimeout(searchLoadingT);
    }, [search]);


    const term = search.trim().toLocaleLowerCase()
    const searchedApps = term ? apps.filter(app => app.title.toLocaleLowerCase().includes(term)) : apps
    const handleSearch = e => {
        setSearchLoading(true)
        setSearch(e.target.value)
        setSearchLoading(false)

    }

    if (loading) {
        return <Loader></Loader>
    }

    return (
        <div className="my-10 md:my-20 container mx-auto p-4">

            <h1 className="text-center text-[2rem] font-bold">Our All Apps</h1>
            <p className="text-center my-3 text-xl text-[#627382]">Explore All Apps on the Market developed by us. We code for Millions</p>

            <div className="flex flex-col md:flex-row justify-between my-5">
                <h2 className='text-2xl font-semibold'>({apps.length}) Apps Found</h2>
                <div>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input onChange={e => handleSearch(e)} value={search} type="search" className="grow" placeholder="Search" />

                    </label>

                </div>
            </div>

            <div>
                {
                    searchLoading && <Loader />
                }
            </div>

            <div className="my-7 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4 p-4">
                {
                    searchedApps.length > 0 ? searchedApps.map(app => <AppCard app={app} key={app.id}></AppCard>) : <div className="col-span-7 py-5 flex flex-col items-center justify-center">
                        <h2 className="text-2xl text-center my-5 font-bold">No Apps Found </h2>
                        <button onClick={() => setSearch('')} className="btn btn-outline">Show All Apps</button>
                    </div>
                }
            </div>
        </div>
    );
};

export default Apps;