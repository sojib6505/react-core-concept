import './App.css'
import Counter from './counter'
import PersonsDetail from './PersonsDetail'
import Users from './Users'
function App() {
  function handleClick(){
    alert('Click the button')
  }
  const sum = (num1) => {
    alert(num1 + 8)
  }
  const handleClick2 = () => {
   alert('Click 2')
  }
  return (
    <>
    <div>
      <PersonsDetail></PersonsDetail>
    </div>
     <button onClick={handleClick}>Click Me</button>
     <button onClick={handleClick2}>Click2</button>
     <button onClick={()=>{alert('click3')}}>Click3</button>
     <button onClick={() => sum(2)}>click4</button>
     <Counter></Counter>
     <Users></Users>
    </>
  )
}

export default App
