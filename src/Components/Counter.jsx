import { useEffect, useState } from "react";

const Counter = () => {
	const [count, setCount] = useState(0);
	const [alert, setAlert] = useState("Counter is Normal");
	useEffect(() => {
		if (count > 10) {
			setAlert("Counter is High");
		}
        else if(count < 0 ){
            setAlert("Counter is in negative")
        }
	}, [count]);

	//infinite loop issue
	return (
		<>
			<h1 style={{color: `${count > 10 ? "red":"white"}`}}>Counter App</h1>
			<h2>{alert}</h2>
			<p>{count}</p>
			<button onClick={() => setCount(count + 1)}>Increase</button>
			<button onClick={() => setCount(0)}>Reset</button>
			<button onClick={() => setCount(count - 1)}>Decrease</button>
		</>
	);
};

export default Counter;
