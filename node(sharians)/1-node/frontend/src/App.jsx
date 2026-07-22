import CreatePost from './pages/CreatePost'
import React from 'react'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Feed from './pages/Feed'

const App = () => {
  return (
    <div>
      
      <Router>
        <Routes>
        <Route path='/create-post' element={<CreatePost/>}></Route>
        <Route path='/feed' element={<Feed/>}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App

