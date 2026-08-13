
import { BrowserRouter, Routes , Route } from "react-router"
import Home from "./Pages/Home"

import Register from './Pages/Auth/Register/index';
import Login from "./Pages/Auth/Login";
import Notfound from "./Pages/Notfound";




export function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Home />}/>
            <Route path="login" element={<Login />}/>
            <Route path="register" element={<Register />}/>
            <Route path="*" element={<Notfound/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
