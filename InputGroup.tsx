
import React from 'react';

interface InputGroupProps {
  label: string;
  id: string;
  children: React.ReactNode;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, id, children }) => {
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={id} className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
};

export default InputGroup;
