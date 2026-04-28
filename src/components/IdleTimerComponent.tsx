import { useIdleTimer } from 'react-idle-timer/legacy'
import {useEffect, useState} from "react";


export const IdleTimerComponent = () => {

    const [idleTimer, setIdleTimer] = useState('Активний')
    const [remainingTime, setRemainingTime] = useState(0)

    const onIdle = () => {
        setIdleTimer('Неактивний')
    }
    const onActive = () =>{
        setIdleTimer('Активний')
    }
    const onAction = () =>{
        console.log('користувач виконав дію')
    }

    const { getRemainingTime } = useIdleTimer({
        onIdle,
        onActive,
        onAction,
        timeout: 10*1000,
        throttle: 1000,
    })

    useEffect(() => {
        setRemainingTime(Math.ceil(getRemainingTime() / 1000))

        const inteval = setInterval(()=>{
            setRemainingTime(Math.ceil(getRemainingTime() / 1000))
        },1000)
        return () => clearInterval(inteval)

    },[getRemainingTime])

    return (
        <>
            <h1>Головна сторінка</h1>
            <h3>{idleTimer}</h3>
            <p>часу лишилось до без діяльності : {remainingTime} </p>
        </>
    )
}
