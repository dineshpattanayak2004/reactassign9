import { useEffect, useState } from "react";
import "./DigitalClock.css";

function DigitalClock(){

    const [time,setTime] = useState(new Date());

    useEffect(()=>{

        const interval =
        setInterval(()=>{

            setTime(new Date());

        },1000);

        return () =>
        clearInterval(interval);

    },[]);

    return(

        <div className="clock-container">

            <div className="clock-card">

                <h1> Digital Clock</h1>

                <div className="clock-time">

                    {
                        time.toLocaleTimeString()
                    }

                </div>

                <div className="clock-date">

                    {
                        time.toDateString()
                    }

                </div>
                <div className="clock-footer">
                  Real Time Digital Clock 
                 </div>

            </div>

        </div>
    )
}

export default DigitalClock;