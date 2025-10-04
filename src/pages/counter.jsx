// src/pages/Counter.jsx
import { useSelector, useDispatch } from 'react-redux';
import {
   increment,
   decrement,
   reset,
   fetchInitialCount,
} from '../features/counter/counterSlice';
import { useEffect } from 'react';

export default function Counter() {
   const { value, loading, error } = useSelector((state) => state.counter);
   const dispatch = useDispatch();

   useEffect(() => {
      dispatch(fetchInitialCount());
   }, [dispatch]);

   return (
      <div className='bg-gray-900 min-h-screen flex flex-col justify-center items-center text-white p-4'>
         <h1 className='text-6xl md:text-8xl font-bold mb-8'>
            {loading ? 'Loading...' : value}
         </h1>
         {error && <p className='text-red-500 mb-4'>{error}</p>}
         <div className='flex flex-wrap gap-4'>
            <button
               onClick={() => dispatch(increment())}
               className='px-6 py-3 bg-green-600 rounded-lg text-xl md:text-2xl hover:bg-green-700 transition'
            >
               +
            </button>
            <button
               onClick={() => dispatch(decrement())}
               className='px-6 py-3 bg-red-600 rounded-lg text-xl md:text-2xl hover:bg-red-700 transition'
            >
               -
            </button>
            <button
               onClick={() => dispatch(reset())}
               className='px-6 py-3 bg-gray-700 rounded-lg text-xl md:text-2xl hover:bg-gray-600 transition'
            >
               Reset
            </button>
         </div>
      </div>
   );
}
