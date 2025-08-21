import  { Component } from 'react'
type StateType = {
    name: string;
};
export default class Exercise01 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            name: 'Pham Minh Tuan'
        };
    }
  render() {
    return (
      <div>
        <div>Ho va ten: {this.state.name}</div>
      </div>
    )
  }
}
