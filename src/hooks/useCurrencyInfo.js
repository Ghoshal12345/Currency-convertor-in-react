import { useEffect, useState } from "react";

function useCurrencyInfo(currency){//this is my custom hook to fetch data of other currencies with respect to 'currently selected currency'

    const [data, setData]= useState({});
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>setData(res[currency]));
    }, [currency]);
    useEffect(()=>{
        console.log(data)
    },[data]);
    console.log(data);
    return data;
}
export default useCurrencyInfo;