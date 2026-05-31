
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <section className="text-center py-16">
            <h2 className="text-3xl font-bold mb-4">
                Counter App
            </h2>

            <p className="text-4xl mb-6">
                {count}
            </p>

            <div className="flex justify-center gap-4">
                <button
                  onClick={() =>
                    setCount(count + 1)
                  }
                  className="bg-green-500 text-white px-4 py-2 rounded"
                  >
                    Increment
                  </button>

                  <button
                    onClick={() =>
                      setCount(count - 1)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Decrement
                  </button>

                  <button
                    onClick={() => 
                        setCount(0)
                    }
                    className="bg-gray-500 text-white px-4 py-2 rounded"
                    >
                        Reset
                    </button>
            </div>
        </section>
    );
}

export default Counter;


