import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";


const InstallAppCard = ({ app, handleUninstall }) => {
    const { title, ratingAvg, downloads, size, image } = app
    return (
        <div className="my-5 shadow-lg p-4 w-full rounded-lg flex flex-wrap justify-between items-center">
            <div className="flex gap-6 flex-col md:flex-row">
                <div className="h-20 w-20 overflow-hidden">
                    <img className="w-full object-cover rounded-sm" src={image} alt="" />
                </div>
                <div className="flex flex-col justify-around">
                    <h3 className="text-[#001931] font-bold ">{title}</h3>
                    <div className="flex gap-3 items-center">
                        <div>
                            <button className="rounded-sm p-1 flex justify-center items-center gap-1 text-[#00D390] font-medium">
                                <MdOutlineFileDownload />
                                {downloads}
                            </button>
                        </div>
                        <div>
                            <button className=" rounded-sm p-1 flex justify-center items-center gap-1 text-[#FF8811] font-medium">
                                <FaStar />
                                {ratingAvg}
                            </button>
                        </div>
                        <div>
                            <p>{size} MB</p>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <button onClick={() => handleUninstall(app)} className="btn text-white bg-[#00D390]">Uninstall</button>
            </div>
        </div>
    );
};

export default InstallAppCard;