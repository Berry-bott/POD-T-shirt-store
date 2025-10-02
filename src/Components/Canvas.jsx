// import React, { useRef, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import TextInput from './TextInput';
// import Sobel from 'sobel';

// const Canvas = ({ style }) => {
//   const [ascii, setAscii] = useState('');
//   const canvasRef = useRef();

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     const img = new Image();
//     img.onload = () => drawAndProcessImage(img);
//     img.src = URL.createObjectURL(file);
//   };

//   const drawAndProcessImage = (img) => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');
//     const width = 60;
//     const height = (img.height / img.width) * width;

//     canvas.width = width;
//     canvas.height = height;

//     ctx.drawImage(img, 0, 0, width, height);
//     const imageData = ctx.getImageData(0, 0, width, height);
//     const sobelData = new Sobel(imageData).toImageData();
//     setAscii(convertToAscii(sobelData));
//   };

//   const convertToAscii = (imgData) => {
//     const { width, height, data } = imgData;
//     const chars = '8;.*a%&';
//     let output = '';
//     for (let y = 0; y < height; y++) {
//       for (let x = 0; x < width; x++) {
//         const idx = (y * width + x) * 4;
//         const brightness = data[idx];
//         if (brightness > 50) {
//           const charIndex = Math.floor((brightness / 255) * (chars.length - 1));
//           output += chars[charIndex];
//         } else {
//           output += ' ';
//         }
//       }
//       output += '\n';
//     }
//     return output;
//   };

//   return (
//     <div className="w-full md:w-2/3 space-y-4">
//       <div className="border-2 border-dashed p-4 rounded relative">
//         <p>Drop an image or</p>
//         <label className={`cursor-pointer inline-block px-4 py-2 mt-2 rounded ${style.button}`}>
//           Select File
//           <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//         </label>
//       </div>

//       <div className="relative overflow-auto whitespace-pre leading-tight border p-4 rounded h-[60vh]">
//         <canvas ref={canvasRef} style={{ display: 'none' }} />
//         <pre className="absolute top-0 left-0 z-0" style={{ fontFamily: 'monospace', fontSize: '10px', lineHeight: '10px' }}>
//           {ascii}
//         </pre>
//       </div>
//     </div>
//   );
// };

// export default Canvas;


import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import TextInput from './TextInput';
import Sobel from 'sobel';

const Canvas = ({ style }) => {
  const [ascii, setAscii] = useState('');
  const canvasRef = useRef();

  // Setup react-hook-form
  const { control } = useForm({
    defaultValues: {
      tshirtText: '', // Initialize with an empty string for t-shirt text
    },
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const img = new Image();
    img.onload = () => drawAndProcessImage(img);
    img.src = URL.createObjectURL(file);
  };

  const drawAndProcessImage = (img) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = 60;
    const height = (img.height / img.width) * width;

    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(img, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height);
    const sobelData = new Sobel(imageData).toImageData();
    setAscii(convertToAscii(sobelData));
  };

  const convertToAscii = (imgData) => {
    const { width, height, data } = imgData;
    const chars = '8;.*a%&';
    let output = '';
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const brightness = data[idx];
        if (brightness > 50) {
          const charIndex = Math.floor((brightness / 255) * (chars.length - 1));
          output += chars[charIndex];
        } else {
          output += ' ';
        }
      }
      output += '\n';
    }
    return output;
  };

  return (
    <div className="w-full md:w-2/3 space-y-4">
      {/* Image Upload Section */}
      <div className="border-2 border-dashed p-4 rounded relative">
        <p>Drop an image or</p>
        <label className={`cursor-pointer inline-block px-4 py-2 mt-2 rounded ${style.button}`}>
          Select File
          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
        </label>
      </div>

      {/* ASCII Art Display */}
      <div className="relative overflow-auto whitespace-pre leading-tight border p-4 rounded h-[60vh]">
        <canvas ref={canvasRef} style={{ display: 'none' }} />
        <pre className="absolute top-0 left-0 z-0" style={{ fontFamily: 'monospace', fontSize: '10px', lineHeight: '10px' }}>
          {ascii}
        </pre>
      </div>

      {/* T-shirt Text Input */}
      <TextInput control={control} style={style} />
    </div>
  );
};

export default Canvas;
