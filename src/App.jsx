import './App.css'
import Project from './Project.jsx'
import People from './people.jsx'
let fruit = '草莓'
function App() {

  return (
    <div>
      <Project fruit={fruit} isFruit={true} />
      <People />
    </div>
  )
}

export default App
