// PasswordStrengthMeter.jsx
import React, { useState } from "react";
import zxcvbn from "zxcvbn";

const PasswordStrengthMeter = () => {
    const [password, setPassword] = useState("");
    const [result, setResult] = useState(null);

    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        setPassword(newPassword);

        if (newPassword) {
            const evaluation = zxcvbn(newPassword);
            setResult(evaluation);
        } else {
            setResult(null);
        }
    };

    const createPasswordLabel = (result) => {
        switch (result.score) {
            case 0:
                return "Very Weak";
            case 1:
                return "Weak";
            case 2:
                return "Fair";
            case 3:
                return "Good";
            case 4:
                return "Strong";
            default:
                return "";
        }
    };

    return (
        <div className="password-strength-meter">
            <label>Enter Password:</label>
            <input
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Your password..."
            />

            {/* Strength progress bar */}
            {result && (
                <>
                    <div className="progress-bar-container">
                        <div
                            className={`progress-bar score-${result.score}`}
                            style={{ width: `${(result.score + 1) * 20}%` }}
                        ></div>
                    </div>

                    <p className={`label score-label-${result.score}`}>
                        Strength: <strong>{createPasswordLabel(result)}</strong>
                    </p>

                    {/* Feedback section */}
                    {(result.feedback.warning || result.feedback.suggestions.length > 0) && (
                        <div className="feedback">
                            {result.feedback.warning && (
                                <p className="warning">
                                    ⚠️ {result.feedback.warning}
                                </p>
                            )}

                            {result.feedback.suggestions.length > 0 && (
                                <ul>
                                    {result.feedback.suggestions.map(
                                        (suggestion, index) => (
                                            <li key={index}>{suggestion}</li>
                                        )
                                    )}
                                </ul>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default PasswordStrengthMeter;
