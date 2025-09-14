import React, {useState} from "react";
import {
    Container, Button, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, IconButton,
    TextField, MenuItem, Select, FormControl, InputLabel
} from "@mui/material";
import {Edit, Delete} from "@mui/icons-material";
import {useNavigate} from "react-router-dom";
import CarForm from "./CarForm";

export default function CarList({cars, onAdd, onEdit, onDelete}) {
    const [open, setOpen] = useState(false);
    const [editCar, setEditCar] = useState(null);
    const [search, setSearch] = useState("");
    const [sortField, setSortField] = useState("");
    const navigate = useNavigate();

    const filteredCars = cars.filter(
        (c) =>
            c.brand.toLowerCase().includes(search.toLowerCase()) ||
            c.model.toLowerCase().includes(search.toLowerCase()) ||
            String(c.year).includes(search) ||
            String(c.price).includes(search)
    );

    const sortedCars = [...filteredCars].sort((a, b) => {
        if (!sortField) return 0;
        return a[sortField] > b[sortField] ? 1 : -1;
    });

    return (
        <Container sx={{mt: 4}}>
            <Button variant="outlined" color="success" onClick={() => setOpen(true)}>
                Добавить машину
            </Button>

            <TextField
                size="small"
                sx={{ml: 2,}}
                label="Поиск (марка/год/цена)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <FormControl sx={{ml: 2, minWidth: 150}}>
                <InputLabel>Сортировка</InputLabel>
                <Select value={sortField}  size="small" onChange={(e) => setSortField(e.target.value)}>
                        onChange={(e) => setSortField(e.target.value)}>
                    <MenuItem value="">Без сортировки</MenuItem>
                    <MenuItem value="year">По году</MenuItem>
                    <MenuItem value="price">По цене</MenuItem>
                </Select>
            </FormControl>

            <TableContainer component={Paper} sx={{mt: 2}}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Марка</TableCell>
                            <TableCell>Модель</TableCell>
                            <TableCell>Год</TableCell>
                            <TableCell>Цена</TableCell>
                            <TableCell>Действия</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sortedCars.map((car) => (
                            <TableRow
                                key={car.id}
                                hover
                                sx={{cursor: "pointer"}}
                                onClick={() => navigate(`/cars/${car.id}`)}
                            >
                                <TableCell>{car.id}</TableCell>
                                <TableCell>{car.brand}</TableCell>
                                <TableCell>{car.model}</TableCell>
                                <TableCell>{car.year}</TableCell>
                                <TableCell>{car.price}</TableCell>
                                <TableCell onClick={(e) => e.stopPropagation()}>
                                    <IconButton color="primary" onClick={() => {
                                        setEditCar(car);
                                        setOpen(true);
                                    }}>
                                        <Edit/>
                                    </IconButton>
                                    <IconButton color="error" onClick={() => onDelete(car.id)}>
                                        <Delete/>
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {(open || editCar) && (
                <CarForm
                    open={open}
                    handleClose={() => {
                        setOpen(false);
                        setEditCar(null);
                    }}
                    onSave={(newCar) => {
                        if (editCar) {
                            onEdit({...editCar, ...newCar});
                        } else {
                            onAdd(newCar);
                        }
                    }}
                    initialData={editCar}
                />
            )}
        </Container>
    );
}
