"use client";
import React from "react";

interface CarState {
    color: string;
}

function Bike(props: { brand: string }) {
    return (
        <h2>My favorite bike is {props.brand}</h2>
    );
}

function Garage(props: { cars: any; }) {
    const cars = props.cars;
    return (
      <>
        {cars.length > 0 &&
          <h2>
            You have {cars.length} cars in your garage.
          </h2>
        }
      </>
    );
  }

  const cars = ['Ford', 'BMW', 'Audi'];

class Car extends React.Component<{}, CarState> {
    constructor(props: {}) {
        super(props);
        this.state = {color: "red"};
    }

    render() {
        return (
            <>
            <h1>My favorite color is {this.state.color}</h1>
            <Bike brand="Honda" />
            <Garage cars={cars} />
            </>
        );
    }
}

export default Car;