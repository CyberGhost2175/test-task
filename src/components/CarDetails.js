import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Typography, Button } from "@mui/material";

export default function CarDetails({ cars }) {
    const { id } = useParams();
    const car = cars.find((c) => c.id === parseInt(id));
    if (!car) return <Typography variant="h6">Машина не найдена</Typography>;

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4">{car.brand} {car.model}</Typography>
            <img  src="https://cdn.jdpower.com/Average%20Weight%20Of%20A%20Car.jpg"
                  style={{ width: "50%", height: "100%" }}
                  alt="car"/>
            <Typography>Год: {car.year}</Typography>
            <Typography>Цена: {car.price} $</Typography>
            <Button component={Link} to="/" sx={{ mt: 2 }} variant="outlined">Назад</Button>
        </Container>
    );
}
