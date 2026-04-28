import { ToastContainer, toast } from 'react-toastify';
import {useState} from "react";


export const ToastNotification = () => {
    const [inputValue, setInputValue] = useState('');
    const notify = () => toast.success('Ви зареєструвались !!!')
    const formSubmit = (e:any) =>{
        e.preventDefault();
        if (!inputValue.trim()) {
            toast.error('Будь ласка, введіть дані!');
            return;
        }
        notify();
        console.log(formSubmit);
        setInputValue('')
    }

    return (

        <>
            <form onSubmit={formSubmit}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Введіть ваше ім'я..."
                />
                <button type='submit'>Зареєструватись</button>
            </form>
            <button onClick={notify}>Notify !</button>
            <ToastContainer/>
        </>

    )
}
