import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import Boarding from './pages/Boarding'
import Pantry from './pages/Pantry'
import Story from './pages/Story'
import Book from './pages/Book'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/boarding" element={<Boarding />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/story" element={<Story />} />
        <Route path="/book" element={<Book />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
