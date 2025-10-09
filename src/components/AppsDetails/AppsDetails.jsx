import { useParams } from "react-router";
import { useEffect, useState } from "react";
import useApps from "../../hooks/useApps";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";
import RatingChart from "../RatingChart/RatingChart";
import { getInstalledApps, setInstalledToLS } from "../../utilities/localStorage";
import NoAppFound from "../NoAppFound/NoAppFound";
import Loader from "../Loader/Loader";
import toast, { Toaster } from 'react-hot-toast';

const AppsDetails = () => {
  const { appId } = useParams();
  const [installed, setInstalled] = useState(false);
  const { apps, loading } = useApps();

  const detailApp = apps.find((app) => parseInt(app.id) === parseInt(appId));

  useEffect(() => {
    if (!detailApp) {
      return;
    }
    const installedApps = getInstalledApps();
    const alreadyInstalled = installedApps.some((app) => app.id === detailApp.id);
    setInstalled(alreadyInstalled);
  }, [detailApp]);

  if (loading) {
    return <Loader></Loader>;
  }

  if (!detailApp) {
    return <NoAppFound/>
  }

  const {
    image,
    title,
    companyName,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
    description,
  } = detailApp;

  const handleInstall = () => {
    if(installed){
        toast.error("Already installed")
        return
    }
    toast.success('Installed Successfully')
    setInstalledToLS(detailApp);
    setInstalled(true); 
  };

  return (
    <div className="container mx-auto my-10 p-4 md:p-8">
      <div className="flex md:flex-row flex-col gap-10 border-gray-400 border-b p-7">
        <div className="md:w-1/3 overflow-hidden h-80">
          <img className="w-full object-cover" src={image} alt={title} />
        </div>
        <div className="md:w-2/3 flex flex-col">
          <div className="border-b w-full pb-7 border-gray-400">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p>
              Developed by: <span className="primary-color">{companyName}</span>
            </p>
          </div>
          <div className="my-5 flex gap-8 flex-1">
            <div>
              <MdOutlineFileDownload className="text-[40px] text-[#00D390]" />
              <p>
                <small>Downloads</small>
              </p>
              <h3 className="text-2xl font-bold">{downloads}</h3>
            </div>
            <div>
              <FaStar className="text-[40px] text-[#FF8811]" />
              <p>
                <small>Rating Average</small>
              </p>
              <h3 className="text-2xl font-bold">{ratingAvg}</h3>
            </div>
            <div>
              <AiFillLike className="text-[40px] text-[#632EE3]" />
              <p>
                <small>Total Reviews</small>
              </p>
              <h3 className="text-2xl font-bold">{reviews}</h3>
            </div>
          </div>
          <div>
            <button
              onClick={handleInstall}
              className="btn text-white bg-[#00D390]"
              
            >
              {installed
                ? "Installed"
                : `Install Now (${size} MB)`}
            </button>
            <Toaster />
          </div>
        </div>
      </div>

      <div className="py-7 border-gray-400 border-b">
        <RatingChart ratings={ratings} />
      </div>

      <div>
        <h2 className="font-bold text-2xl my-5">Description</h2>
        <p className="text-[#627382]">{description}</p>
      </div>
    </div>
  );
};

export default AppsDetails;
