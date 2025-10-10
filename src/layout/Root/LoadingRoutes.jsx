import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Loader from "../../components/Loader/Loader";




const LoadingRoutes = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setLoading(true);
        const loadingTime = setTimeout(() => {
            setLoading(false);
        }, 500);

        return () => clearTimeout(loadingTime);
    }, [location]);
    return (
        <>
            {loading ?
                <Loader /> :
                children 
            }

        </>
    );
};

export default LoadingRoutes;