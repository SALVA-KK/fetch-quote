import { useState ,useEffect} from "react"

function Quotes(){
    const[data,setdata] = useState([])
    useEffect( ()=>{
    fetch("https://dummyjson.com/quotes")
        .then((quotes)=>quotes.json())
        .then((data)=>setdata(data.quotes))
  },[])
    return(
       <>{data.map((quotes)=>
        quotes.id<=10 ? (<h1>{quotes.quote}</h1>):undefined)}</>
    )
}
export default Quotes