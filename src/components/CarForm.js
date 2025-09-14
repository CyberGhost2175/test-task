import React, {useState} from "react";
import {
    Dialog, DialogTitle, DialogContent,
    TextField, DialogActions, Button
} from "@mui/material";

export default function CarForm({open, handleClose, onSave, initialData}) {
    const [car, setCar] = useState(
        initialData || {brand: "", model: "", year: "", price: ""}
    );
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setCar({...car, [e.target.name]: e.target.value});
    };


    const validate = () => {
        let newErrors={}
        if(!car.brand) newErrors.brand="Марка обязательна!";
        if(!car.model) newErrors.model="Модель обязательна";
        if (!car.year || isNaN(car.year) || parseInt(car.year) <= 1900) {
            newErrors.year = "Введите корректный год (>1900)";
        }
        if (!car.price || isNaN(car.price) || parseFloat(car.price) <= 0) {
            newErrors.price = "Цена должна быть положительным числом";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = () => {
        if (!validate()) return;
        onSave({
            ...car,
            year: parseInt(car.year),
            price: parseFloat(car.price),
        });
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>{initialData ? "Редактировать машину" : "Добавить машину"}</DialogTitle>
            <DialogContent>
                <TextField margin="dense" label="Марка" name="brand" value={car.brand} onChange={handleChange}
                           fullWidth/>
                <TextField margin="dense" label="Модель" name="model" value={car.model} onChange={handleChange}
                           fullWidth/>
                <TextField margin="dense" label="Год" name="year" value={car.year} onChange={handleChange} fullWidth/>
                <TextField margin="dense" label="Цена" name="price" value={car.price} onChange={handleChange}
                           fullWidth/>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Отмена</Button>
                <Button variant="contained" onClick={handleSubmit}>
                    Сохранить
                </Button>
            </DialogActions>
        </Dialog>
    );
}
