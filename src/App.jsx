import CountriesGrid from './Components/Main/CountriesGrid';
import About from './Components/Pages/About';
import CountryPage from './Components/Pages/CountryPage';
import NOtFOund from './Components/Pages/NotFound'
import { Routes, Route } from 'react-router-dom';
import Layout from '../Routes/Layout';

function App() {
  return (
    <>
    
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CountriesGrid />} />
          <Route path="about" element={<About />} />
          <Route path="country/:countryname" element={<CountryPage/>} />
          <Route path="*" element={<NOtFOund/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
