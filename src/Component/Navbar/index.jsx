import { Link } from "react-router";


export default function Navbar() {
  return (
    <nav className="bg-indigo-500 w-full mx-auto mt-1 flex items-center justify-between p-4 rounded">
        <Link to={"/"} className="logo font-bold text-white">Home</Link>
        <ul className="flex items-center gap-2 ">
            <li>
                <Link className="bg-white py-1 px-2 rounded-md font-semibold border-gray-300 " to={"/login"}>Login</Link>
            </li>
            <li>
                <Link className="bg-white py-1 px-2 rounded-md font-semibold border-gray-300 " to={"/register"}>Register</Link>
            </li>
            
        </ul>
    </nav>
  )
}
