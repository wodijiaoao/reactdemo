import { useState } from 'react';
import { sculptureList } from './data.jsx';


//Hooks ——以 use 开头的函数——只能在组件或自定义 Hook 的最顶层调用。
// 每次你的组件渲染时，useState 都会给你一个包含两个值的数组：
// state 变量 (index) 会保存上次渲染的值。
// state setter 函数 (setIndex) 可以更新 state 变量并触发 React 重新渲染组件。

//在同一组件的每次渲染中，Hooks 都依托于一个稳定的调用顺序，如果只在顶层调用 Hooks，
// 那么每次渲染时，Hooks 都将以相同的顺序被调用，这使得 React 可以在渲染之间保持状态的一致性。
// 那么每次渲染时，Hooks 都能对应上之前的调用。
//state是隔离且私有的 如果你渲染同一组件两次，每个副本都会有隔离的state
// state完全私有于声明它的组件，父组件无法更改


// 设置state会触发渲染
// 一个 state 变量的值永远不会在一次渲染的内部发生变化， 即使其事件处理函数的代码是异步的。


//把一系列state更新加入队列 会对state更新进行批处理
//react会等到事件处理函数中的所有代码都运行完毕再处理你的state更新
//可以用函数的方式进行相同变量的同时修改

//更新state中的对象 需要深拷贝一个对象
//需要替换他们，而不是直接修改 (应该把state里的值都视为只读的)
//要通过调用set的方法触发重新渲染

// Immer 可以帮助你更方便地更新 state 中的对象，而不需要手动深拷贝。
// proxy对象
// 更新state中的数组


// 转换数组 
// 如果你想改变数组中的某些或全部元素，
// 你可以用 map() 创建一个新数组。你传入 map 的函数决定了要根据每个元素的值或索引（或二者都要）对元素做何处理。
export default function Gallery() {
  const [index,setIndex] = useState(0)
  const [showMore,setShowMore] = useState(false)
  
  function handleNextClick() {
    setIndex(index => index + 1)
    setIndex(index => index + 1)
    setIndex(index => index + 1)
  }
  function handleMoreClick() {
    setShowMore(!showMore)
  }
  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handleNextClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i> 
        by {sculpture.artist}
      </h2>
      <h3>  
        ({index + 1} of {sculptureList.length})
      </h3>
         <button onClick={handleMoreClick}>
        {showMore ? 'Hide' : 'Show'} details
      </button>
       {showMore && <p>{sculpture.description}</p>}

      <img 
        src={sculpture.url} 
        alt={sculpture.alt}
      />
      <p>
        {sculpture.description}
      </p>
    </>
  );
}