import Counter from '../Components/Counter'
import Card from '../Components/Card'

const Home = () => {
  return (
    <div>
        <Counter/>
        <hr />
        <br />
        <Card details={{name:"Rahul", age:21 , city:"Delhi" , course:"React"}}/>
    </div>
  )
}

export default Home