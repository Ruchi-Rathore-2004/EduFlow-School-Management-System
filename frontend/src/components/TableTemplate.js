import React, { useState } from 'react';
import { StyledTableCell, StyledTableRow } from './styles';
import {
    Table, TableBody, TableContainer, TableHead, TablePagination, Paper, Box,
    TextField, InputAdornment, Button, Typography, Stack, IconButton, Chip, useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';

const TableTemplate = ({
    buttonHaver: ButtonHaver,
    columns,
    rows = [],
    title = 'EduFlow Records',
    showActions = true,
}) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredRows = rows.filter(row => {
        if (!searchTerm.trim()) return true;
        return columns.some(col => {
            const val = row[col.id];
            return val !== undefined && val !== null && String(val).toLowerCase().includes(searchTerm.toLowerCase());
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
        <Paper
            elevation={0}
            sx={{
                width: '100%',
                overflow: 'hidden',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '16px',
                backgroundColor: 'background.paper',
            }}
        >
            {/* Toolbar: Search + Record Count + Export Buttons */}
            <Box
                sx={{
                    p: 2,
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'stretch', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: 1.5,
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    backgroundColor: 'background.paper',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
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
                            endAdornment: searchTerm && (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        aria-label="Clear search"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setPage(0);
                                        }}
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{ minWidth: { xs: '100%', sm: 260 } }}
                    />
                    <Chip
                        label={`${filteredRows.length} ${filteredRows.length === 1 ? 'record' : 'records'}`}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary' }}
                    />
                </Box>

                <Stack direction="row" spacing={1}>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<PictureAsPdfIcon fontSize="small" sx={{ color: '#ef4444' }} />}
                        onClick={handleExportPDF}
                        disabled={filteredRows.length === 0}
                        sx={{ borderRadius: '8px', fontSize: '0.78rem', py: 0.6 }}
                    >
                        PDF
                    </Button>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<DescriptionIcon fontSize="small" sx={{ color: '#10b981' }} />}
                        onClick={handleExportExcel}
                        disabled={filteredRows.length === 0}
                        sx={{ borderRadius: '8px', fontSize: '0.78rem', py: 0.6 }}
                    >
                        Excel
                    </Button>
                </Stack>
            </Box>

            <TableContainer sx={{ maxHeight: 540 }}>
                <Table stickyHeader aria-label={title}>
                    <TableHead>
                        <StyledTableRow>
                            {columns.map((column) => (
                                <StyledTableCell
                                    key={column.id}
                                    align={column.align}
                                    style={{ minWidth: column.minWidth }}
                                >
                                    {column.label}
                                </StyledTableCell>
                            ))}
                            {showActions && ButtonHaver && (
                                <StyledTableCell align="center">
                                    Actions
                                </StyledTableCell>
                            )}
                        </StyledTableRow>
                    </TableHead>
                    <TableBody>
                        {filteredRows.length === 0 ? (
                            <StyledTableRow>
                                <StyledTableCell colSpan={columns.length + (showActions && ButtonHaver ? 1 : 0)} align="center" sx={{ py: 5 }}>
                                    <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                                        No matching records found.
                                    </Typography>
                                </StyledTableCell>
                            </StyledTableRow>
                        ) : (
                            filteredRows
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row, rowIndex) => {
                                    return (
                                        <StyledTableRow hover role="checkbox" tabIndex={-1} key={row.id || rowIndex}>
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
                                            {showActions && ButtonHaver && (
                                                <StyledTableCell align="center">
                                                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                                        <ButtonHaver row={row} />
                                                    </Box>
                                                </StyledTableCell>
                                            )}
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
                    borderTop: `1px solid ${theme.palette.divider}`,
                    color: 'text.secondary',
                }}
            />
        </Paper>
    );
};

export default TableTemplate;
