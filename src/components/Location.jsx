
import React from "react";

const Location = ({ naziv, adresa }) => {
    return (
        <div>
            <h2>{naziv}</h2>
            <p>
                Adresa: <span>{adresa}</span>
            </p>
        </div>
    );
};

export default Location;
