import React, { useEffect, useState } from 'react';
import { getInstalledApps, removeAppFromLS } from '../utilities/localStorage';
import InstallAppCard from '../components/InstallAppCard/InstallAppCard';
import toast, { Toaster } from 'react-hot-toast';


const Installation = () => {
    const [installedApps, setInstalledApps] = useState([])
    const [sort, setSort] = useState('')

    const parseDownloadCount = downloads => {
        const num = parseFloat(downloads)
        if(downloads.toLowerCase().includes('m')){
            return num * 1000000
        }
        if(downloads.toLowerCase().includes('k')){
            return num * 1000
        }
        
    }

    useEffect(() => {
        const getInstalledAppsFromLS = getInstalledApps()
        console.log(getInstalledAppsFromLS);
        if(sort === 'down-des'){
            setInstalledApps(getInstalledAppsFromLS.sort((a, b) => parseDownloadCount( b.downloads)- parseDownloadCount(a.downloads)))
            return
        }
        if(sort === 'down-asc'){
            setInstalledApps(getInstalledAppsFromLS.sort((a, b) => parseDownloadCount(a.downloads)-parseDownloadCount(b.downloads)))
            return
        }
        setInstalledApps(getInstalledAppsFromLS)
    }, [sort])

    const handleUninstall = app => {
        removeAppFromLS(app)
        const getInstalledAppsFromLS = getInstalledApps()
        setInstalledApps(getInstalledAppsFromLS);
        toast.success('Uninstalled Successfully')
    }



    return (
        <div className='my-10 p-8 md:p-4 container mx-auto'>
            <Toaster/>

            <h1 className='text-3xl font-bold text-center'>Your Installed Apps</h1>
            <p className='text-center font-semibold text-[#627382] my-3'>Explore All Trending Apps on the Market developed by us</p>

            <div className='flex justify-between'> 
                <div>
                    <h3 className='text-xl font-bold'>{installedApps.length} Apps Found</h3>
                </div>
                <div>
                    <fieldset className="fieldset text-[#627382]">
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className="select">
                            <option value={'none'}>Sort By Downloads</option>
                            <option value={'down-des'}>High To Low</option>
                            <option value={'down-asc'}>Low To High</option>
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