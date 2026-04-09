import { useState } from "react";
const Counter = ({button}) => {
	const [count, setCount] = useState(0);
	console.log(button);
	
	const increase = () => {
		setCount((prev) => {
			return prev + 1;
		});
	};
	const decrease = () => {
		setCount((prev) => {
			return prev - 1;
		});
	};
	return (
		<div>
			<h1>Counter</h1>
			<button onClick={increase}>Increase</button>
			<p>{count}</p>
			<button onClick={decrease}>Decrease</button>
		</div>
	);
};

export default Counter;
