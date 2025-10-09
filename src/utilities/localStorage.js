

const getInstalledApps = () => {
    const storedApps = localStorage.getItem('installed')
    if(storedApps){
        return JSON.parse(storedApps)
    }
    return []
}

const setInstalledToLS = app => {
    const appList = getInstalledApps()
    const duplicate = appList.some(a => a.id === app.id)
    if(duplicate){
        return
    }
    let updatedList = [...appList, app]
    localStorage.setItem('installed', JSON.stringify(updatedList))
}

const removeAppFromLS = app => {
    const appList = getInstalledApps()
    const remaining = appList.filter(a => a.id !== app.id)
    localStorage.setItem('installed', JSON.stringify(remaining))
}



export {getInstalledApps, setInstalledToLS, removeAppFromLS}