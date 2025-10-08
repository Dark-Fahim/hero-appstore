import { MdOutlineFileDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";

const AppCard = ({ app }) => {
    const { title, downloads, ratingAvg, image } = app
    return (

        <div className="card bg-base-100 p-4 shadow-sm hover:scale-105 transition ease-in">
            <figure className="h-48 overflow-hidden">
                <img className="w-full object-cover"
                    src={image}
                    alt={title} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                
                <div className="flex justify-between">
                    <button className="bg-[#F1F5E8] rounded-sm p-1 flex justify-center items-center gap-1 text-[#00D390] font-medium">
                        <MdOutlineFileDownload/>
                        {downloads}
                    </button>
                    <button className="bg-[#FFF0E1] rounded-sm p-1 flex justify-center items-center gap-1 text-[#FF8811] font-medium">
                        <FaStar/>
                        {ratingAvg}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AppCard;