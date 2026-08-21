import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCartApi } from "../api/cartApi";
import { setCart, setCartLoading, clearCartState } from "../redux/cartSlice";

const useLoadCartOnAuth = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    const loadCart = async () => {
      if (isAuthenticated && user?.role === "customer") {
        dispatch(setCartLoading(true));
        try {
          const res = await getCartApi();
          dispatch(setCart(res.data.data));
        } catch (err) {
          // token might be invalid/expired — safe to ignore, authMiddleware/interceptor handles logout
        } finally {
          dispatch(setCartLoading(false));
        }
      } else {
        dispatch(clearCartState());
      }
    };

    loadCart();
  }, [isAuthenticated, user?.role, dispatch]);
};

export default useLoadCartOnAuth;