import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Banner from "../assets/Resident-Evil-Game.webp";
const Home = () => {
	return (
		<>
			<Nav />
			<section style={{textAlign:"center"}}>
				<div className="banner">
					<img
						src={Banner}
						alt="Banner image"
						loading="lazy"
						style={{ width: "100%" }}
						height={650}
					/>
				</div>
				<h2 style={{color:"white", fontSize:"50px", padding:"1rem"}}>Popular Titles</h2>
				<div className="games">
					<div className="game-1">
						<button className="btn">Show More</button>
					</div>
					<div className="game-2">
						<button className="btn">Show More</button>
					</div>
					<div className="game-3">
						<button className="btn">Show More</button>
					</div>
				</div>
			</section>
			<section>
				<div className="about">
					<span style={{color:"white",fontSize:"x-large"}}>The Resident Evil series has sold over a 100 million copies, </span>
					<span style={{color:"white",fontSize:"x-large"}}>and has expanded to a variety of other media, including CGI movies, </span>
					<span style={{color:"white",fontSize:"x-large"}}>theme park attractions, and even Hollywood blockbusters.</span>
					<button style={{backgroundColor:"#f78f8f",padding:"1rem 2rem", border:"none",borderRadius:"32px"}}>Learn More</button>
				</div>
			</section>
			<hr />
			<Footer />
		</>
	);
};

export default Home;
