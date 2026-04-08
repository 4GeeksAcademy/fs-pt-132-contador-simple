import React from "react";

const Segundero = (props) => {
    const sixDigits = props.seconds.toString().padStart(6, "0");
    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-center">
                <div className="bg-dark text-white p-4 rounded d-flex gap-3 fs-1">
                    <div>
                        <i className="fa-regular fa-clock"></i>
                    </div>
                    {sixDigits.split("").map((digit, index) => (
                        <div key={index} className="px-3">
                            {digit}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Segundero;