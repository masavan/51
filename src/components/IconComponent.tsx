import { AiFillAndroid  } from "react-icons/ai";
import { GoAlertFill  } from "react-icons/go";

export const IconComponent = () => {
    return (
        <>
            <h1>Android icon {<AiFillAndroid style={{color:'yellow'}}/>}</h1>
            <br/>
            <h1>Dangerous {<GoAlertFill style={{scale:'40px', color:'red', marginLeft:'15px' }}/>} </h1>
        </>
    )
}