import React from "react";
import Location from "./Location";

const Sellers = () => {
    const locations = [
        { naziv: "Auto centar Gavrić", adresa: "Gaudijeva 13, Novi Sad" },
        { naziv: "Auto centar Ivković", adresa: "Mihaila Pupina 2, Novi Sad" },
        { naziv: "Auto centar Klisa", adresa: "Ilije Birčanina 23, Novi Sad" },
        { naziv: "Auto Centar Liman", adresa: "Pabla Pikasa 3, Novi Sad" },
    ];

    return (
        <section className="sellers">
            <h1>Prodajne lokacije</h1>
            <div className="locations">
                {locations.map((loc) => (
                    <Location key={loc.naziv} naziv={loc.naziv} adresa={loc.adresa} />
                ))}
            </div>
        </section>
    );
};

export default Sellers;