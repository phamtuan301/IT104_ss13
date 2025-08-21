import  { useState } from 'react'
import Children_Comp from './Children_Comp';

function Parent_Comp() {
  const [name, setName] = useState<string>('Pham Minh Tuan');

  return (
    <div>
      <div>Ho va ten ben component cha:{name}</div> 
        <Children_Comp name={name} />
    </div>
  );
}

export default Parent_Comp;
