function Price(){
    let costs = ['Ksh.70','Ksh.90', 'Ksh.80','Ksh.50', 'Ksh.6', 'Ksh.40', 'Ksh.50',  ]
    return(
        <>
        <h3>Prices</h3>
        <ul>
            {costs.map((cost) => (<li>{cost}</li>))}
        </ul>
        </>
    )
}

export default Price