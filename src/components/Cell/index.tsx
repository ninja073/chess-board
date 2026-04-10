const Cell = ({children,dark,...props})=>{
    return (<button className={`cell ${dark ? 'black' : 'white'}`} {...props}>{children}</button>)
}
export default Cell