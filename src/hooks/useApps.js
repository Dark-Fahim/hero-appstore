import axios from "axios"
import { useEffect, useState } from "react"



const useApps = () => {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [apps, setApps] = useState([])
    useEffect(() => {
        setLoading(true)
        axios('/appsData.json')
        .then(data => setApps(data.data))
        .catch(err => setError(err))
        .finally(() => setLoading(false))
    },[])

    return {loading, error, apps}
}

export default useApps