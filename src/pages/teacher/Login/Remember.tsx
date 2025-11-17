// import { ChangeEvent } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { changeIsRemember } from '@/store/authConfigSlice';
// import { IRootState } from '@/store';

// function Remember() {
//   const dispatch = useDispatch();
//   const isRemember = useSelector((state: IRootState) => state.auth.isRemember);
//   const savePassword = useSelector((state: IRootState) => state.auth.savePassword);

//   const handleCheckRemember = (e: ChangeEvent<HTMLInputElement>) => {
//     dispatch(changeIsRemember(e.target.checked));
//   };

//   return (
//     <>
//       {savePassword && (
//         <div className='inline-flex items-center pr-4'>
//           <label
//             className='relative flex cursor-pointer items-center rounded-full p-3'
//             htmlFor='remember'
//             data-ripple-dark='true'
//           >
//             <input
//               checked={isRemember}
//               onChange={handleCheckRemember}
//               id='remember'
//               type='checkbox'
//               className='before:content[""] peer relative h-5 w-5 cursor-pointer appearance-none border-[2px] border-[#737373] transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-teacher checked:bg-teacher checked:before:bg-teacher hover:before:opacity-10'
//             />
//             <div className='pointer-events-none absolute top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 text-white opacity-0 transition-opacity peer-checked:opacity-100'>
//               <svg
//                 xmlns='http://www.w3.org/2000/svg'
//                 className='h-3.5 w-3.5'
//                 viewBox='0 0 20 20'
//                 fill='currentColor'
//                 stroke='currentColor'
//                 strokeWidth='1'
//               >
//                 <path
//                   fillRule='evenodd'
//                   d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
//                   clipRule='evenodd'
//                 ></path>
//               </svg>
//             </div>
//           </label>
//           <label className='mt-px cursor-pointer select-none text-[14px] ' htmlFor='remember'>
//             認証情報を保存する
//           </label>
//         </div>
//       )}
//     </>
//   );
// }

// export default Remember;
