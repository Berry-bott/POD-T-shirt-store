import React from 'react';
import { useForm } from 'react-hook-form';
// import TextInput from './Components/TextInput';


const CustomizationForm = ({ style }) => {
  const { register } = useForm({
    defaultValues: {
      height: 180,
      weight: 80,
    },
  });

  return (
    <div>
      <h2 className="text-lg font-semibold">T-Shirt Customization</h2>
      <label>
        Build
        <select className={`w-full mt-1 p-2 rounded ${style.input}`} {...register('build')}>
          <option value="athletic">Athletic</option>
          <option value="lean">Lean</option>
          <option value="regular">Regular</option>
        </select>
      </label>

      <label>
        Height (cm)
        <input
          type="number"
          defaultValue={180}
          className={`w-full mt-1 p-2 rounded ${style.input}`}
          {...register('height')}
        />
      </label>

      <label>
        Weight (kg)
        <input
          type="number"
          defaultValue={80}
          className={`w-full mt-1 p-2 rounded ${style.input}`}
          {...register('weight')}
        />
      </label>
    </div>
  );
};

export default CustomizationForm;
