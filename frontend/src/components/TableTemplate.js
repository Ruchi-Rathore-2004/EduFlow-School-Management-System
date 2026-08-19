import React, { useState } from 'react';
import { StyledTableCell, StyledTableRow } from './styles';
import {
    Table, TableBody, TableContainer, TableHead, TablePagination, Paper, Box,
    TextField, InputAdornment, Button, Typography, Stack
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';

const TableTemplate = ({ buttonHaver: ButtonHaver, columns, rows = [], title = 'EduFlow Records' }) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRows = rows.filter(row => {
        if (!searchTerm.trim()) return true;
        return columns.some(col => {
            const val = row[col.id];
            return val && String(val).toLowerCase().includes(searchTerm.toLowerCase());
        });
    });

    const handleExportPDF = () => {
        exportToPDF(title, columns, filteredRows, `${title.replace(/\s+/g, '_')}_Report.pdf`);
    };

    const handleExportExcel = () => {
        const exportData = filteredRows.map(row => {
            const cleanRow = {};
            columns.forEach(col => {
                cleanRow[col.label] = row[col.id];
            });
            return cleanRow;
        });
        exportToExcel(exportData, `${title.replace(/\s+/g, '_')}_Report.xlsx`);
    };

    return (
        <Paper elevation={0} sx={{ width: '100%', overflow: 'hidden', border: '1px solid #e2e8f0', borderRadius: '16px' }}>
            {/* Toolbar: Search + Export Buttons */}
            <Box
                sx={{
                    p: 2,
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'stretch', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 2,
                    borderBottom: '1px solid #e2e8f0',
                    backgroundColor: 'background.paper',
                }}
            >
                <TextField
                    size="small"
                    placeholder="Search records..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setPage(0);
                    }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                            </InputAdornment>
                        ),
                    }}
                    sx={{ maxWidth: 320 }}
                />

                <Stack direction="row" spacing={1}>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<PictureAsPdfIcon fontSize="small" sx={{ color: '#ef4444' }} />}
                        onClick={handleExportPDF}
                        sx={{ borderRadius: '8px', fontSize: '0.8rem' }}
                    >
                        Export PDF
                    </Button>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<DescriptionIcon fontSize="small" sx={{ color: '#10b981' }} />}
                        onClick={handleExportExcel}
                        sx={{ borderRadius: '8px', fontSize: '0.8rem' }}
                    >
                        Export Excel
                    </Button>
                </Stack>
            </Box>

            <TableContainer sx={{ maxHeight: 540 }}>
                <Table stickyHeader aria-label="sticky table">
                    <TableHead>
                        <StyledTableRow>
                            {columns.map((column) => (
                                <StyledTableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth, fontWeight: 700 }}
                                >
                                    {column.label}
                                </StyledTableCell>
                            ))}
                            <StyledTableCell align="center" style={{ fontWeight: 700 }}>
                                Actions
                            </StyledTableCell>
                        </StyledTableRow>
                    </TableHead>
                    <TableBody>
                        {filteredRows.length === 0 ? (
                            <StyledTableRow>
                                <StyledTableCell colSpan={columns.length + 1} align="center" sx={{ py: 4 }}>
                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                        No matching records found.
                                    </Typography>
                                </StyledTableCell>
                            </StyledTableRow>
                        ) : (
                            filteredRows
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row) => {
                                    return (
                                        <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.id || Math.random()}>
                                            {columns.map((column) => {
                                                const value = row[column.id];
                                                return (
                                                    <StyledTableCell key={column.id} align={column.align}>
                                                        {
                                                            column.format && typeof value === 'number'
                                                                ? column.format(value)
                                                                : value
                                                        }
                                                    </StyledTableCell>
                                                );
                                            })}
                                            <StyledTableCell align="center">
                                                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                                                    <ButtonHaver row={row} />
                                                </Box>
                                            </StyledTableCell>
                                        </StyledTableRow>
                                    );
                                })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25, 100]}
                component="div"
                count={filteredRows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={(event, newPage) => setPage(newPage)}
                onRowsPerPageChange={(event) => {
                    setRowsPerPage(parseInt(event.target.value, 10));
                    setPage(0);
                }}
                sx={{
                    borderTop: '1px solid #e2e8f0',
                    color: 'text.secondary',
                }}
            />
        </Paper>
    );
};

export default TableTemplate;