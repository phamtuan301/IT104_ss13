import { Component } from 'react'
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}
interface ChildrenProps {
  product: Product;
}
export default class Children extends Component<ChildrenProps> {
  render() {
    const {id, name, price, quantity } = this.props.product;
    return (
      <div>
        <div>San pham ben component con:</div>
        <div>Id: {id}</div>
        <div>Name: {name}</div>
        <div>Price: {price}</div>
        <div>Quantity: {quantity}</div>
      </div>
    )
  }
}
