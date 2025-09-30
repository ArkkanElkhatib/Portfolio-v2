import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from 'react-router-dom'
import Portfolio from './Portfolio';
import Cleaning from './components/Cleaning';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Portfolio />} />
                <Route path='/cleaning' element={<Cleaning />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;
