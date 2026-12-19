import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { FetchData } from "./slice1";
import CoinCard from "./coinCard";

export function CoinCreate(){


    const dispatch=useDispatch();
    const {data,loading,error}=useSelector((state)=>state.slice1)

    useEffect(()=>{
        dispatch(FetchData(20));
    },[])

    if(loading){
        return  <h1>Data is loading</h1>
    }
    if(error){
        return <h1>An error has occour</h1>
    }
    return(
        <>
        <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",textAlign:"center"}}>
            {data.map((value)=><CoinCard key={value.id} coin={value}></CoinCard>)}
        </div>
        </>
    )
}