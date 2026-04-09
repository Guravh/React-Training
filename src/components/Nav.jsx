import logo from "../assets/Logo.png"
const Nav = () => {
	return (
		<>
			<header>
				<nav>
                    <ul>
                        <li><a href="">Home</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Contact</a></li>
                        <li><a href="">Services</a></li>
                    </ul>
                    <img src={logo} alt="" height={100} width={200}/>
                </nav>
			</header>
		</>
	);
};

export default Nav;
