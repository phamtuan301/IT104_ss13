import { Component } from "react";
import Children from "./Children";
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
interface ParentState {
  product: Product;
}
export default class Parent extends Component<{}, ParentState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Laptop Dell XPS",
        price: 25000000,
        quantity: 5,
      },
    };
  }

  render() {
    return (
      <div>
        <Children product={this.state.product} />
      </div>
    );
  }
}
