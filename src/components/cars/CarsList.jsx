
import React from "react";

const CarsList = ({ cars, selectedCar }) => {
  return (
    <div
      className="offers"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)", // 2 kolone po redu
        gap: "15px"
      }}
    >
      {cars.map((car) => (
        <div
          key={car.id}
          style={{
            border: car.id === selectedCar.id ? "2px solid orange" : "1px solid #ccc",
            borderRadius: "8px",
            padding: "10px",
            textAlign: "center",
            backgroundColor: car.id === selectedCar.id ? "#fff3e0" : "white",
          }}
        >
          <img src={car.image} alt={car.model.name} width={120} />
          <p>Već od {car.price.fromEUR.toLocaleString("sr-RS")}€</p>
        </div>
      ))}
    </div>
  );
};

export default CarsList;
