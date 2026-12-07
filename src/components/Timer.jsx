import {useState,useRef,useEffect} from "react"

function Timer() {
    const [seconds,setSeconds]=useState(0)

    let intervalID=useRef(null)

    const startTimer=()=>{
        if(intervalID.current!==null){
            return
        }
        intervalID.current=setInterval(()=>{
            setSeconds(prev=>prev+1)
        },1000)
    }
    const stopInterval=()=>{
        clearInterval(intervalID.current)
        intervalID.current=null;
    }

    const resetTimer=()=>{
           clearInterval(intervalID.current)
           intervalID.current=null;
           setSeconds(0)
    }

    useEffect(()=>{},[])

    return(
        <>
        <h1>Timer</h1>
        <p>{seconds}</p>
        <button type="button" onClick={startTimer}>Start</button>
        <button type="button" onClick={stopInterval}>Stop</button>
        <button type="button" onClick={resetTimer}>Reset</button>
        </>
    )
}

export default Timer