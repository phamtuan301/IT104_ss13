import  { Component } from 'react'
import Exercise01 from './components/Exercise01'
import Exercise02 from './components/Exercise02'
import Exercise03 from './components/Exercise03'
import Parent_Comp from './components/Parent_Comp'
import Parent from './components/Parent'
import ListPost from './components/ListPost'
import App1 from './components/App1'
export default class App extends Component {
  render() {
    return (
      <>
        <Exercise01 />
        <Exercise02 />
        <Exercise03 />
        <Parent_Comp />
        <Parent />
        <ListPost/>
        <App1 />
       </>

    )
  }
}
