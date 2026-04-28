import './App.css'
import {IconComponent} from "./components/IconComponent.tsx";
import {ToastNotification} from "./components/ToastNotification.tsx";
import {IdleTimerComponent} from "./components/IdleTimerComponent.tsx";

function App() {

  return (
    <>
        <IconComponent/>
        <br/>
        <br/>
        <ToastNotification/>
        <br/>
        <br/>
        <IdleTimerComponent/>
    </>
  )
}

export default App
