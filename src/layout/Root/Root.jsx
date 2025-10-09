import { Outlet,  } from "react-router";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";
import LoadingRoutes from "./LoadingRoutes";


const Root = () => {
    return (
        <div className=" flex flex-col min-h-screen">
            <Header></Header>
            
            <div className="">
                
                <LoadingRoutes>
                    <Outlet></Outlet>
                </LoadingRoutes>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;