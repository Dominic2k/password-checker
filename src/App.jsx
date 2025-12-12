import { useEffect, useRef } from "react";
import "./App.css";
import PasswordStrengthMeter from "./components/PasswordStrengthMeter";
import drawMatrix from "./components/Matrix.js";

function App() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const cleanup = drawMatrix(canvasRef.current);
        return () => cleanup();
    }, []);

    return (
        <div className="app">
            <canvas ref={canvasRef} className="matrix-canvas"></canvas>
            <div className="content-container">
                <h1>Password Strength Checker</h1>
                <PasswordStrengthMeter />
            </div>
        </div>
    );
}

export default App;
