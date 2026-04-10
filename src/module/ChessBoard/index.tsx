import Cell from "../../components/Cell";
import SquareBlock from "../../components/SquareBlock";

const ChessBoard: React.FC = () => {
    const handleCellClick=(pos1,pos2)=>{
        console.log(pos1,pos2)
    }
    
    return ( <SquareBlock>
        {[...Array(8).keys()]?.map((item)=>{
            return (<SquareBlock.Row key={'r'+item}>
                {[...Array(8).keys()]?.map((items)=> (<Cell dark={(item+items)%2 === 1} key={'c'+items} onClick={()=>handleCellClick(item,items)} ><>{item} {items}</></Cell>))}
            </SquareBlock.Row>)
        })}
    </SquareBlock> );
}
 
export default ChessBoard;