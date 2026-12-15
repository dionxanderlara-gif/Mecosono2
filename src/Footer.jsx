import { MdEmail } from "react-icons/md";

function Footer(){
    return(
        <footer className="bg-black text-white h-25 p-5">
            <div className="grid grid-cols-3">
                <h3><MdEmail /> mecosono@gmail.com</h3>
                <h3>telephone (+63 2) 8285 2163</h3>
                <h3>2F, Techportal Bldg., UP-Ayalaland Technohub, Commonwealth Avenue Diliman, 1101, Quezon City</h3>
            </div>
            
            <h3 className="flex justify-center">All Rights Reserved © 2018-2024 Mecosono</h3>
        </footer>
    );
}

export default Footer;