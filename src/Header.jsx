import logo from './assets/mecosono-logo-with-text.jpg'

function Header(){
    return(
        <nav className="ultra text-white content-center fixed top-0 w-full h-15 justify-end items-center gap-8 border-b border-white/10 bg-[#111111]">
            <img src={logo} className="h-15" />
            <div className="flex justify-end grid-cols-3 gap-5 mr-5 text-xl">
                <a href="#" className="text-center w-20">Home</a>
                <a href="#" className="text-center w-20">Collection</a>
                <a href="#" className="text-center w-20">Booking</a>
            </div>
        </nav>
    );
}

export default Header;