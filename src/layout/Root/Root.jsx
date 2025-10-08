import { Outlet, useNavigation } from "react-router";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Loader from "../../components/Loader/Loader";


const Root = () => {
    const navigation = useNavigation()
    const isLoading = navigation.state === 'loading'
    return (
        <div className="container mx-auto p-4 md:p-6">
            <Header></Header>
            {
                isLoading && <Loader></Loader> 
            }
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;