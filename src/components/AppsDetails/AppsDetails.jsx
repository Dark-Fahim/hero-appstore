import { useParams } from "react-router";
import useApps from "../../hooks/useApps";


const AppsDetails = () => {
    const {appId} = useParams()
    console.log(appId);
    const {apps, loading} = useApps()
    const detailApp = apps.find(app =>parseInt(app.id) === parseInt(appId))
    if(loading){
        return <p>Loading......</p>
    }
    const {image, title, companyName} = detailApp
    console.log(image);
    console.log(detailApp);
    return (
        <div className="container mx-auto">
            <div>
                <img src={image} alt="" />
                <div>
                    <h1 className="text-2xl font-bold">{detailApp.title}</h1>
                    <p>Developed by: <span className="primary-color">{detailApp.companyName}</span></p>
                </div>
            </div>
            
        </div>
    );
};

export default AppsDetails;