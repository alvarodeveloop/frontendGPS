import React, { ChangeEvent, useState } from 'react';
import { Form, ListGroup } from 'react-bootstrap';

export interface ICustomSelectPickerOption {
  label: string;
  value: string;
}
export interface ICustomSelectPicker {
  options: ICustomSelectPickerOption[]
}

const CustomSelectPicker: React.FC<ICustomSelectPicker> = ({ options }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<ICustomSelectPickerOption | null>(null);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
  };

  const handleSelectOption = (option: ICustomSelectPickerOption) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Form.Control
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleSearch}
        onClick={() => setIsOpen(true)}
      />
      {isOpen && (
        <ListGroup>
          {filteredOptions.map((option, index) => (
            <ListGroup.Item
              key={index}
              action
              onClick={() => handleSelectOption(option)}
            >
              {option.label}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
      {selectedOption && <p>Selected option: {selectedOption.label}</p>}
    </div>
  );
};

export default CustomSelectPicker;