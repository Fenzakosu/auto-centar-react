
import React from "react";

const CarDetails = ({ car }) => {
    if (!car) return null;

    return (
        // <section className="car-details" style={{ display: "flex", padding: "20px" }}>


        //     <img src={car.image} alt={car.model.name} width={1000} height={700} />
        //     <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        //         <div style={{ display: "flex", justifyContent: 'space-around', alignItems: 'center', margin: "20px", gap: '20px' }}>
        //             <h4>Izračunaj cenu svog auta iz snova</h4>
        //             <span>
        //                 <p>Počevši od {car.price.fromEUR}€</p>
        //             </span>
        //         </div>
        //         <div style={{ display: "flex", justifyContent: 'space-around', margin: "20px", gap: '20px' }}>
        //             <p><strong>Model automobila:</strong> <div>{car.model.name}</div></p>
        //             <p><strong>Tipovi motora:</strong> <div>{car.engines.join(", ")}</div></p>
        //         </div>

        //         <div style={{ display: "flex", justifyContent: 'space-around', margin: "20px", gap: '20px' }}>
        //             <p>
        //                 <strong>Boja:</strong>
        //                 <div>
        //                     <span
        //                         style={{
        //                             display: "inline-block",
        //                             width: "20px",
        //                             height: "20px",
        //                             backgroundColor: car.colorHex, // boja iz podataka
        //                             marginLeft: "10px",
        //                             border: "1px solid #ccc",
        //                             verticalAlign: "middle",
        //                             borderRadius: "4px" // opciono, za malo zaobljenije ivice
        //                         }}
        //                     ></span>
        //                     {car.colorHex}
        //                 </div>

        //             </p>

        //             <p><strong>Tip boje automobila:</strong> <div>{car.finish}</div></p>
        //         </div>

        //         <div style={{ display: "flex", justifyContent: 'space-around', margin: "20px", gap: '20px' }}>
        //             <p><strong>Opseg cene:</strong>  <div>od {car.price.fromEUR}€ do {car.price.toEUR}€</div></p>
        //             <p><strong>Email:</strong> <div>{car.finish}</div></p>
        //         </div>


        //     </div>
        // </section>
        <section
            className="car-details"
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                padding: "20px",
                alignItems: "flex-start"
            }}
        >
            {/* Slika */}
            <img
                src={car.image}
                alt={car.model.name}
                style={{ width: "100%", maxWidth: "500px", borderRadius: "8px" }}
            />

            {/* Podaci */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", flex: 1 }}>


                <p>
                    <strong>Izračunaj cenu svog auta iz snova</strong>
                </p>
                <p>
                    Počevši od {car.price.fromEUR}€
                </p>


                <p>
                    <strong>Model automobila:</strong><br />
                    {car.model.name}
                </p>

                <p>
                    <strong>Tipovi motora:</strong><br />
                    {car.engines.join(", ")}
                </p>

                <p>
                    <strong>Boja:</strong><br />
                    <span
                        style={{
                            display: "inline-block",
                            width: "20px",
                            height: "20px",
                            backgroundColor: car.colorHex,
                            marginRight: "10px",
                            border: "1px solid #ccc",
                            verticalAlign: "middle",
                            borderRadius: "4px"
                        }}
                    ></span>
                    {car.colorHex}
                </p>

                <p>
                    <strong>Tip boje:</strong><br />
                    {car.finish}
                </p>

                <p>
                    <strong>Opseg cene:</strong><br />
                    od {car.price.fromEUR}€ do {car.price.toEUR}€
                </p>

                <p>
                    <strong>Email:</strong><br />
                    {car.email || "N/A"}
                </p>
            </div>
        </section>

    );
};

export default CarDetails;
