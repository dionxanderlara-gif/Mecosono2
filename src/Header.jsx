import MecoLogo from 'src/assets/mecosono-hd-logo-transparent-with-white-circle.png';

function Header(){
    return(
        <header className="bg-black text-white grid-cols-2 flex justify-between">

            <img className="h-16 m-5" src={MecoLogo} alt="Mecosono Logo"></img>
            
            <ul className="grid grid-cols-3 content-center w-80 flex justify-end">
                <li><a href="#" className="text-center">Home</a></li>
                <li><a href="#" className="text-center">Collection</a></li>
                <li><a href="#" className="text-center">Booking</a></li>
            </ul>
        </header>
    );
}

export default Header;