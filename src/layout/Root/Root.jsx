import { Outlet, useNavigation } from "react-router";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";


const Root = () => {
    const navigation = useNavigation()
    const isLoading = navigation.state === 'loading'
    return (
        <div className=" flex flex-col min-h-screen">
            <Header></Header>
            {
                isLoading && <Loader></Loader>
            }
            <div className="flex-1 container mx-auto p-4 md:p-6">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;