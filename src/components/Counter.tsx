import type { AppDispatch, RootState } from "../store";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, incrementByAmount } from "../slices/counterSlice";

const Counter = () => {
    const count = useSelector((state: RootState) => state.counter.value)

    // dispatch === mengirim (dispatch) sebuah action ke store.
    // Begitu action dikirim, Redux store akan memprosesnya lewat reducer dan mengubah state global sesuai logic-nya.
    const dispatch = useDispatch<AppDispatch>()

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={() => dispatch(increment())}>
                Increment
            </button>
            <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>
            <button onClick={() => dispatch(incrementByAmount(5))}>
                Increment by 5
            </button>
        </div>
    );
};

export default Counter;