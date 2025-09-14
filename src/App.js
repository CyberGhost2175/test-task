import React, {useEffect, useState} from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import CarList from "./components/CarList";
import CarDetails from "./components/CarDetails";
import './App.css'
export default function App() {
    const [cars, setCars] = useState(() => {
        const saved = localStorage.getItem("cars");
        return saved ? JSON.parse(saved) : [
            { id: 1, brand: "Toyota", model: "Camry", year: 2020, price: 25000 },
            { id: 2, brand: "BMW", model: "X5", year: 2021, price: 55000 },
        ];
    });

    useEffect(() => {
        localStorage.setItem("cars", JSON.stringify(cars));
    }, [cars]);

    const addCar = (car) => {
        const newCar = {
            ...car,
            id: Math.floor(Math.random() * 10) ,
            year: parseInt(car.year),
            price: parseFloat(car.price),
        };
        setCars((prev) => [...prev, newCar]);
    };

    const editCar = (updatedCar) => {
        setCars((prev) =>
            prev.map((c) =>
                c.id === updatedCar.id
                    ? {
                        ...updatedCar,
                        year: parseInt(updatedCar.year),
                        price: parseFloat(updatedCar.price),
                    }
                    : c
            )
        );
    };

    const deleteCar = (id) => {
        setCars((prev) => prev.filter((c) => c.id !== id));
    };

    return (
        <Router>
            <AppBar position="static" >
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 0.01 }}>Car Manager Service</Typography>
                    <Button  color="inherit" component={Link} to="/">Главная</Button>
                </Toolbar>
            </AppBar>

            <Routes>
                <Route path="/" element={<CarList cars={cars} onAdd={addCar} onEdit={editCar} onDelete={deleteCar} />} />
                <Route path="/cars/:id" element={<CarDetails cars={cars} />} />
            </Routes>
        </Router>
    );
}
