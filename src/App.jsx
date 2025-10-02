// import React, { useRef, useState, useEffect } from 'react';
// import Sobel from 'sobel';
// import { useForm } from 'react-hook-form';

// const styles = [
//   {
//     name: 'Light',
//     container: 'bg-white text-gray-800',
//     input: 'border border-gray-300 bg-white text-black',
//     button: 'bg-black text-white',
//     overlayText: 'text-red-600'
//   },
//   {
//     name: 'Dark',
//     container: 'bg-gray-900 text-white',
//     input: 'border border-gray-700 bg-gray-800 text-white',
//     button: 'bg-white text-black',
//     overlayText: 'text-green-400'
//   },
//   {
//     name: 'Retro',
//     container: 'bg-yellow-900 text-pink-50',
//     input: 'border border-pink-300 bg-yellow-50 text-pink-800',
//     button: 'bg-pink-600 text-yellow-100',
//     overlayText: 'text-blue-700'
//   },
// ];

// const AsciiTshirtCustomizer = () => {
//   const [ascii, setAscii] = useState('');
//   const [styleIndex, setStyleIndex] = useState(0);
//   const canvasRef = useRef();
//   const { register, watch, setValue } = useForm(
//     {
//       defaultValues: {
//         height: 180,
//          weight: 80,
//       },
//     }
//   );
//   const userText = watch('tshirtText') || '';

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

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.altKey && e.key.toLowerCase() === 'q') {
//         setStyleIndex((prev) => (prev + 1) % styles.length);
//       }
//     };
//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, []);

//   const style = styles[styleIndex];

//   return (
//     <div className={`min-h-screen p-6 font-mono ${style.container}`}>
//       <div className="flex flex-col md:flex-row gap-6">
//         <div className="w-full md:w-2/3 space-y-4">
//           <div className="border-2 border-dashed p-4 rounded relative">
//             <p>Drop an image or</p>
//             <label className={`cursor-pointer inline-block px-4 py-2 mt-2 rounded ${style.button}`}>
//               Select File
//               <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
//             </label>
//             <textarea
//               {...register('tshirtText')}
//               rows={3}
//               maxLength={180}
//               className={`w-full mt-4 p-2 rounded resize-none ${style.input}`}
//               placeholder="Write your t-shirt message (max 3 lines)..."
//             />
//           </div>

//           <div className="relative overflow-auto whitespace-pre leading-tight border p-4 rounded h-[60vh]">
//             <canvas ref={canvasRef} style={{ display: 'none' }} />
//             <pre
//               className="absolute top-0 left-0 z-0"
//               style={{ fontFamily: 'monospace', fontSize: '10px', lineHeight: '10px' }}
//             >
//               {ascii}
//             </pre>
//             <pre
//               className={`absolute top-5 left-5 z-10 text-4xl font-bold ${style.overlayText}`}
//               style={{ whiteSpace: 'pre-wrap' }}
//             >
//               {userText}
//             </pre>
//           </div>
//         </div>

//         <div className="w-full md:w-1/3 border p-4 rounded space-y-4">
//           <h2 className="text-lg font-semibold">T-Shirt Customization</h2>
//           <label>
//             Build
//             <select className={`w-full mt-1 p-2 rounded ${style.input}`} {...register('build')}>
//               <option value="athletic">Athletic</option>
//               <option value="lean">Lean</option>
//               <option value="regular">Regular</option>
//             </select>
//           </label>

//           <label>
//             Height (cm)
//             <input
//               type="number"
//               className={`w-full mt-1 p-2 rounded ${style.input}`}
//               {...register('height')}
//             />
//           </label>

//           <label>
//             Weight (kg)
//             <input
//               type="number"
//               className={`w-full mt-1 p-2 rounded ${style.input}`}
//               {...register('weight')}
//             />
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AsciiTshirtCustomizer;
import React, { useState } from 'react';
import Canvas from './Components/Canvas';
import TextInput from './Components/TextInput';
import CustomizationForm from './Components/TshirtForm';
import ThemeSwitch from './Components/ThemeSwitcher';

const styles = [
  {
    name: 'Light',
    container: 'bg-white text-gray-800',
    input: 'border border-gray-300 bg-white text-black',
    button: 'bg-black text-white',
    overlayText: 'text-red-600',
  },
  {
    name: 'Dark',
    container: 'bg-gray-900 text-white',
    input: 'border border-gray-700 bg-gray-800 text-white',
    button: 'bg-white text-black',
    overlayText: 'text-green-400',
  },
  {
    name: 'Retro',
    container: 'bg-yellow-900 text-pink-50',
    input: 'border border-pink-300 bg-yellow-50 text-pink-800',
    button: 'bg-pink-600 text-yellow-100',
    overlayText: 'text-blue-700',
  },
];

const App = () => {
  const [styleIndex, setStyleIndex] = useState(0);

  return (
    <div className={`min-h-screen p-6 font-mono ${styles[styleIndex].container}`}>
      <ThemeSwitch setStyleIndex={setStyleIndex} />
      <div className="flex flex-col md:flex-row gap-6">
      {/* <TextInput  style={styles[styleIndex]} /> */}
        <Canvas style={styles[styleIndex]} />
        <div className="w-full md:w-1/3 border p-4 rounded space-y-4">
          <CustomizationForm style={styles[styleIndex]} />
        </div>
      </div>
    </div>
  );
};

export default App;
