// import React from 'react';
// import { useForm } from 'react-hook-form';

// const TextInput = ({ style }) => {
//   const { register, watch } = useForm();
//   const userText = watch('tshirtText') || '';

//   return (
//     <div>
//       <textarea
//         {...register('tshirtText')}
//         rows={3}
//         maxLength={180}
//         className={`w-full mt-4 p-2 rounded resize-none ${style.input}`}
//         placeholder="Write your t-shirt message (max 3 lines)..."
//       />
//       <pre
//         className={`absolute top-5 left-5 z-10 text-4xl font-bold ${style.overlayText}`}
//         style={{ whiteSpace: 'pre-wrap' }}
//       >
//         {userText}
//       </pre>
//     </div>
//   );
// };

// export default TextInput;


// src/TextInput.jsx

import React from 'react';
import { Controller } from 'react-hook-form';

const TextInput = ({ control, style }) => {
  return (
    <Controller
      name="tshirtText"
      control={control}
      render={({ field }) => (
        <textarea
          {...field}
          rows={3}
          maxLength={180}
          className={`w-full mt-4 p-2 rounded resize-none ${style.input}`}
          placeholder="Write your t-shirt message (max 3 lines)..."
        />
      )}
    />
  );
};

export default TextInput;
