import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement } from './actions';

const App = () => { const count = useSelector(state => state.count);// Hakee count-arvon Redux-tilasta
  const dispatch = useDispatch(); // Hakee dispatch-toiminnon

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
     </div>
  );
};

export default App;