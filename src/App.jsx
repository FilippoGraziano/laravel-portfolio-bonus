import { Route, Routes } from 'react-router'
import './App.css'
import ShellLayout from './pages/jsx-pages/ShellLayout'
import Projects from './pages/jsx-pages/Projects'
import Project from './pages/jsx-pages/Project'

const App = () => {

  return (
    <>
      
      <Routes>

        <Route element={<ShellLayout />} >

          <Route path='/' element={<Projects />} />
          <Route path='/:id' element={<Project />} />

        </Route>

      </Routes>

    </>
  )
}

export default App
