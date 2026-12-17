import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";



function Footer(){
    return(
        <footer className="bg-black text-white h-25 p-5 justify-center grid-cols-3">
            <div className="grid-cols-3 flex items-start justify-start text-right gap-2 flex justify-center">
                <h3 className="grid grid-cols-[25px_1fr] "><MdEmail className="flex items-start justify-start text-right" />mecosono@gmail.com</h3>
                <h3 className="grid grid-cols-[25px_1fr]"><BsFillTelephoneFill className="mr-2" />telephone (+63 2) 8285 2163</h3>
                <h3 className="grid grid-cols-[25px_1fr]"><FaLocationDot className="mr-2" />2F, Techportal Bldg., UP-Ayalaland Technohub, Commonwealth Avenue Diliman, 1101, Quezon City</h3>
            </div>
            
            <h3 className="flex justify-center">All Rights Reserved © 2018-2024 Mecosono</h3>
        </footer>
    );
}

export default Footer;