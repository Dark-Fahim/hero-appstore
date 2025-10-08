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
            <div className="">
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;