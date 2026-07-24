import React from 'react';
import '../../scss/base/checkbox.scss';

// Controlled Yes/No pair. The parent owns the value via `checked`:
//   true  -> Yes selected
//   false -> No selected
//   '' / undefined -> nothing selected yet (so we never show a false "pre-ticked"
//                     option the parent doesn't actually know about).
// On click we report the choice through onChange using a synthetic checkbox event,
// so the existing parent handler (`type === 'checkbox' ? checked : value`) keeps working.
const Checkbox = ({ label, yesLabel = "Yes", noLabel = "No", onChange, required, name, checked }) => {
    const isYes = checked === true;
    const isNo = checked === false;

    const emit = (value) => {
        if (onChange) onChange({ target: { name, type: 'checkbox', checked: value } });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', padding: "20px" }}>
            <p>{label} {required ? <span style={{ color: "#a71922", fontWeight: 700 }}>(Required)</span> : ''}</p>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                {/* Yes option */}
                <div className='logo-box'>
                    <label className="checkbox-container">
                        <input
                            type="checkbox"
                            className="logo-check"
                            name={name}
                            checked={isYes}
                            onChange={() => emit(true)}
                        />
                        <span className="checkmark"></span>
                    </label>
                </div>
                <p>{yesLabel}</p>
            </div>

            {/* No option */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className='logo-box' >
                    <label className="checkbox-container">
                        <input
                            type="checkbox"
                            className="logo-check"
                            name={name}
                            checked={isNo}
                            onChange={() => emit(false)}
                        />
                        <span className="cross-mark"></span>
                    </label>
                </div>
                <p>{noLabel}</p>
            </div>
        </div>
    );
};

export default Checkbox;
