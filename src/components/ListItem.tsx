import  { Component } from 'react'
interface PropType {
  content: string;
  id: number;
  children?: React.ReactNode;
}
export default class ListItem extends Component<PropType> {
  static defaultProps = {
    id: 1,
  }
  constructor(props: PropType) {
    super(props);
  }
  render() {
    return (
      <div>
        <div>{this.props.children}</div>
        <div>{this.props.id} {this.props.content}</div>
      </div>
    )
  }
}
