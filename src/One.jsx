function One({isLogin}){
        return (
            <>
            <h1>
                <ul>
                   <h1>{isLogin?"passed":"fail"}</h1>
                </ul>
           </h1>
            </>
        )
    }
export default One