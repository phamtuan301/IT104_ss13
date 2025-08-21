
interface Children_CompProps {
    name: string;
};
function Children_Comp({ name }: Children_CompProps) {
    return (
      <div>
        <div>Ho va ten ben compenent con: {name}</div>
      </div>
    )  
}
export default Children_Comp