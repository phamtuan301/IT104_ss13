import  { Component } from 'react'
type StateType = {
    id: number;
    name: string;
    birth: string;
    address: string;
};
export default class Exercise02 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            id: 1,
            name: 'Pham Minh Tuan',
            birth: '30/01/2006',
            address: 'Ha Noi'
        };
    } 
  render() {
    return (
      <div>
        <div>Thong tin ca nhan</div>
        <div>ID: {this.state.id}</div>
        <div>Ho va ten: {this.state.name}</div>
        <div>Ngay sinh: {this.state.birth}</div>
        <div>Dia chi: {this.state.address}</div>
      </div>
    )
  }
}
