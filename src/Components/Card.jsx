import React, { useEffect, useState } from "react";
import Header from "./Header";
import Button from "./Button";

const Card = ({ details }) => {
    const [name,setName]=useState("");
	const [flag, setFlag] = useState(false);
    useEffect(()=>{
        setName(details.name)
    },[name])
	const handleClick = () => {
		setFlag((prev) => !prev);
	};
	console.log(flag);
// console.log(name);

	return (
		<>
			<div
				className="section"
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
				}}>
				<Header data={{ Title: `${name}`}} />
				<div
					className="card"
					style={{
						border: "1px solid",
						width: "fit-content",
						padding: "1.5rem",
					}}>
					<p>Student Name : {details.name}</p>
					<div className="details" style={{display:`${flag ? "block":"none"}`}}>
						<p>Student Age : {details.age}</p>
						<p>Student City : {details.city}</p>
						<p>Student Course : {details.course}</p>
					</div>
					<br />
					<Button props={{ txt: "Toggle Details", handleClick }} />
					<br />
					<Button props={{ txt: "Submit" }} />
				</div>
			</div>
		</>
	);
};

export default Card;
