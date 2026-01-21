import React from "react";
import { Car } from "./models/Car";

const App: React.FC = () => {
  const myCar = new Car("Tesla", "Model 3", 2024);

  return (
    <div>
      <h1>Vehicle Example</h1>
      <p>
        {myCar.make} {myCar.model} ({myCar.year})
      </p>

      <button onClick={() => myCar.start()}>
        Start Engine
      </button>
    </div>
  );
};

export default App;
