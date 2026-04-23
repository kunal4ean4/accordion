import './App.css'
import Accordion from './components/Accordion'

function App() {
const items=[
  {
    title:"Javascript Basics",
    content:"Learn variables, functions, and loops in Javascript"
  },
  {
    title:"React.js Overview",
    content:"Understand components, state, props in React"
  },
  {
    title:"Node.js",
    content:"Basics of server side development with Node.js"
  },
  {
    title:"Full-Stack Development",
    content:"Build full-stack apps with React and Node.js"
  },
]
  return (
    <>
    <h1 style={{textAlign:"center"}}>Accordion</h1>
     <Accordion items={items}/>
    </>
  )
}

export default App
