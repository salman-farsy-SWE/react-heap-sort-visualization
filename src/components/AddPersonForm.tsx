import React, { useState } from 'react';

interface AddPersonFormProps {
    onAddPerson: (weight: number) => void;
    disabled?: boolean;
}

const AddPersonForm: React.FC<AddPersonFormProps> = ({ onAddPerson, disabled = false }) => {
    const [weight, setWeight] = useState<string>('');
    const [error, setError] = useState<string>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const weightNum = parseInt(weight, 10);

        if (!weight || weight.trim() === '') {
            setError('Please enter a weight');
            return;
        }

        if (isNaN(weightNum)) {
            setError('Weight must be a valid number');
            return;
        }

        if (weightNum <= 0) {
            setError('Weight must be a positive number');
            return;
        }

        if (weightNum > 500) {
            setError('Weight must be less than 500 kg');
            return;
        }

        setError('');
        onAddPerson(weightNum);
        setWeight('');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWeight(e.target.value);
        if (error) setError('');
    };

    return (
        <div className="card-container h-fit">
            <h3 className="text-xl font-bold mb-6 gradient-text-secondary">Add New Person</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label htmlFor="weight-input" className="block text-sm font-semibold text-text-secondary">Weight (kg):</label>
                    <input
                        id="weight-input"
                        className="w-full px-4 py-3 bg-bg-darker border-2 border-border-color rounded-xl text-text-primary focus:outline-none focus:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        type="number"
                        value={weight}
                        onChange={handleInputChange}
                        placeholder="Enter weight"
                        disabled={disabled}
                        min="1"
                        max="500"
                    />
                </div>

                {error && <div className="p-3 bg-danger/15 text-danger rounded-lg border border-danger/30 text-sm animate-fadeIn">{error}</div>}

                <button type="submit" className="btn-primary" disabled={disabled}>
                    Add Person
                </button>
            </form>
        </div>
    );
};

export default AddPersonForm;
