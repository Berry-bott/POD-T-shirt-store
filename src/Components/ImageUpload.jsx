// import React from 'react';
// import TextInput from './Components/TextInput';

// console.log(TextInput);



// const ImageUpload = ({ handleImageUpload, style }) => {
//   return (
//     <div>

//     <div className="border-2 border-dashed p-4 rounded relative">
//       <p>Drop an image or</p>
//       <label className={`cursor-pointer inline-block px-4 py-2 mt-2 rounded ${style.button}`}>
//         Select File
//         <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//       </label>

//     </div>
//       <TextInput  style={styles[styleIndex]} />

//     </div>

//   );
// };

// export default ImageUpload;


import React from 'react';
import { Controller } from 'react-hook-form';

const ImageUpload = ({ control, style, handleImageUpload }) => {
  return (
    <div className={`border-2 border-dashed p-4 rounded  ${style.container}`}>
      <p>Drop an image or</p>
      <label
        className={`cursor-pointer inline-block px-4 py-2 mt-2 rounded ${style.button}`}
      >
        Select File
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />
      </label>

      {/* T-shirt Text Input */}
      {/* <Controller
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
      /> */}
    </div>
  );
};

export default ImageUpload;
