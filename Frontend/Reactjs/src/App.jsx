import {Toaster,toast} from 'sonner'
import{BrowserRouter, Router, Route, Routes} from 'react-router'
import HomePage from './pages/HomePage'
import NotFound from './pages/NotFound'


function App() {
 

 
  return (
    <>
    <Toaster/>  <button onClick={() => toast.success('Hello World!')}>Show Toast</button>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
