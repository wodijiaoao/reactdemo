import './App.css'
import Project from './statesInit/Project.jsx'
import People from './statesInit/people.jsx'
import SetBtn from './statesInit/event.jsx'
import Gallery from './statesInit/setStatus.jsx'
import MovingDot from './statesInit/mouse.jsx'
import Form from './statesInit/zhankaiObj.jsx'
import List from './statesInit/setArray.jsx'


let fruit = '草莓'
function handleClick() {
  alert('点击了按钮')
}
function App() {
//在 React 中所有事件都会传播，除了 onScroll，它仅适用于你附加到的 JSX 标签。
//阻止传播使用e.stopPropagation()
//onClickCapture 事件捕获在事件冒泡之前触发
//e.preventDefault() 阻止事件的默认行为

  return (
    <div onClick={(e) =>{
      e.stopPropagation()
    }}>
      {/* <Project fruit={fruit} isFruit={true} />
      <People />
      <SetBtn onClick={e => {e.stopPropagation()
        handleClick()
      }} /> */}
      {/* <Gallery /> */}
      {/* <Gallery /> */}
      {/* <MovingDot /> */}
      {/* <Form /> */}
      <List />
    </div>
  )
}

export default App
