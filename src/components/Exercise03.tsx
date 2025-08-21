import  { Component } from 'react'
type User = {
    id: number;
    name: string;
    address: string;
}
type StateType = {
    users: User[];
};
export default class Exercise03 extends Component<{}, StateType> {
    constructor(props: {}) {
        super(props);
        this.state = {
            users: [
                { id: 1, name: 'Pham Minh Tuan', address: 'Ha Noi' },
                { id: 2, name: 'Nguyen Van A', address: 'Ho Chi Minh' },
                { id: 3, name: 'Le Thi B', address: 'Da Nang' }
            ]
        };
    }
  render() {
    return (
      <div>
        <table border={1} cellPadding="10" cellSpacing="0">
            <thead>
                <th>Id</th>
                <th>Name</th>
                <th>Age</th>
            </thead>
            <tbody>
                {this.state.users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.address}</td>
                    </tr>
                ))}
            </tbody>      
        </table>
      </div>
    )
  }
}
