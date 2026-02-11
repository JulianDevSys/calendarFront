import { useReducer, useEffect } from "react";

export function useReducerWithLocalStorage<R extends React.Reducer<any, any>>(
  reducer: R,
  initialState: React.ReducerState<R>,
  key: string
): [React.ReducerState<R>, React.Dispatch<React.ReducerAction<R>>] {
  
  const [state, dispatch] = useReducer(reducer, initialState, (initial) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, dispatch];
}

