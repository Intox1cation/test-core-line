import { useAppDispatch } from "@/store/redux";
import { closeDrawer, openDrawer } from '../store/header.slice';

export const useActions = () => {
  const dispatch = useAppDispatch();

  const handleOpen = () => {
    document.body.style.overflow = "hidden";
    dispatch(openDrawer());
  };

  const handleClose = () => {
    document.body.style.overflow = "";
    dispatch(closeDrawer());
  };

  return {
    handleOpen,
    handleClose
  }
};