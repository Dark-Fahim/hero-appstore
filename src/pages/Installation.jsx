import React, { useEffect, useState } from 'react';
import { getInstalledApps, removeAppFromLS } from '../utilities/localStorage';
import InstallAppCard from '../components/InstallAppCard/InstallAppCard';


const Installation = () => {
    const [installedApps, setInstalledApps] = useState([])
    const [sort, setSort] = useState('')
    useEffect(() => {
        const getInstalledAppsFromLS = getInstalledApps()
        if(sort === 'size-des'){
            setInstalledApps(getInstalledAppsFromLS.sort((a, b) => b.size-a.size))
            return
        }
        if(sort === 'size-asc'){
            setInstalledApps(getInstalledAppsFromLS.sort((a, b) => a.size-b.size))
            return
        }
        setInstalledApps(getInstalledAppsFromLS)
    }, [sort])

    const handleUninstall = app => {
        removeAppFromLS(app)
        const getInstalledAppsFromLS = getInstalledApps()
        setInstalledApps(getInstalledAppsFromLS);
    }



    return (
        <div className='my-10 p-8 md:p-4 container mx-auto'>

            <h1 className='text-3xl font-bold text-center'>Your Installed Apps</h1>
            <p className='text-center font-semibold text-[#627382] my-3'>Explore All Trending Apps on the Market developed by us</p>

            <div className='flex justify-between'> 
                <div>
                    <h3 className='text-xl font-bold'>{installedApps.length} Apps Found</h3>
                </div>
                <div>
                    <fieldset className="fieldset text-[#627382]">
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className="select">
                            <option value={'none'}>Sort By Size</option>
                            <option value={'size-des'}>High To Low</option>
                            <option value={'size-asc'}>Low To High</option>
                        </select>
                    </fieldset>
                </div>
            </div>

            <div>
                {
                    installedApps.map(app => <InstallAppCard handleUninstall={handleUninstall} app={app} key={app.id}></InstallAppCard>)
                }
            </div>

        </div>
    );
};

export default Installation;