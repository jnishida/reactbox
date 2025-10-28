'use client'

import '../assets/reactbox.css';

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet, QueryParams } from '../common/Api.ts';
import { Box, Button, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search';
import { ZipResponse, ZipResultRow } from '../common/constants.ts'

const ZipSearchPage = () => {
    const [zipCode, setZipCode] = useState('');
    const [results, setResults] = useState<ZipResultRow[]>([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const search = () => {
        setMessage('');
        const params: QueryParams = [
            ['zipcode', zipCode]
        ];

        apiGet('/search', params)
            .then((data: ZipResponse) => {
                if (data.status && data.status != 200) {
                    setMessage(`${data.status}${data.message}`);
                    return;
                }
                setResults(data.results);
            })
            .catch(error => {
                console.error(error.message);
                console.error(error.stack);
            });
    }

    return (
        <Box>
            <Box>
                {message}
            </Box>
            <Box>
                <Button color='primary' size='large' variant='outlined' onClick={() => navigate('/')}>top</Button>
            </Box>
            <Box paddingTop={2}>
                <TextField label='郵便番号' size='small' onChange={ev => setZipCode(ev.target.value)} />
                <Button color='primary' size='large' variant='contained' startIcon={<SearchIcon />} onClick={search}>検索</Button>
            </Box>
            <Box>
                {results.map((row: ZipResultRow) => (
                    <Box>
                        <Box >{row.zipcode}</Box>
                        <Box >{`${row.address1}${row.address2}${row.address3}`}</Box>
                        <Box >{`${row.kana1}${row.kana2}${row.kana3}`}</Box>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default ZipSearchPage;
