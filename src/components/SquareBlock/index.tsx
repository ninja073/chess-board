const SquareBlock = ({children,...props}) => {
    return ( <div className="squareBlock" {...props}>{children}</div> );
}
const Row = ({children,...props})=>{
    return (<div className="chessRow" {...props}>{children}</div>)
}
SquareBlock.Row = Row;
export default SquareBlock;