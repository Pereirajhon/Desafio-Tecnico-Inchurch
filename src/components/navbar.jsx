import { NavLink } from "react-router-dom";


export default function Navbar(){
    
    return (
        <>
           <header className="w-full h-16 border-b border-border z-40">
                <div className="h-full flex p-8 sm:px-14 h-header justify-between items-center gap-4 sm:gap-8">
                    <h2 className=" text-xl font-semibold"> 
                        <NavLink to='/'>
                            LOJA INCHURCH
                        </NavLink>
                    </h2>
                    
                    <button className="font-medium text-md" onclick=''>
                        Login
                    </button>
                       
                </div>
                
            </header> 
        </>
    
    )
}