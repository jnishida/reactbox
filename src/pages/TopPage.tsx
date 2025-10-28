'use client'

import '../assets/reactbox.css';

import { Box } from '@mui/material';
import { Link } from 'react-router-dom';

const TopPage = () => {
    return (
        <Box>
            <Box>
                {process.env.REACT_APP_TITLE}
            </Box>
            <Box>
                <Box>
                    <Link to="/">TopPage</Link>
                </Box>
                <Box>
                    <Link to='/zip'>ZipSearchPage</Link>
                </Box>
            </Box>
        </Box>
    );
}

export default TopPage;
