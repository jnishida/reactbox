import { FC } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Box, Button, TextField } from '@mui/material'
import TopPage from './pages/TopPage.tsx';
import ZipSearchPage from './pages/ZipSearchPage.tsx';

const App: FC = () => {
    return (
        <div>
            <Router>
                <Routes>
                    <Route path="/zip" element={<ZipSearchPage />} />
                    <Route path="/" element={<TopPage />} />
                </Routes>
            </Router>
        </div>
    );
}

export default App;
