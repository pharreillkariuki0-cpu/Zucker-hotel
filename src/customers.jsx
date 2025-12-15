function Customers(){
    let customer = ['Kariuki','Mary','Njoroge','Elias','Jacob','Lukas','Wambui']
    return(
        <>
        <h3>Customers</h3>
        <ul>
            {customer.map((names) => (<li>{names}</li>))}
        </ul>
        </>
    )
}

export default Customers