import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// useDispatch e useSelector con i tipi del nostro store: così TypeScript conosce
// la forma dello stato e accetta i thunk in dispatch
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
