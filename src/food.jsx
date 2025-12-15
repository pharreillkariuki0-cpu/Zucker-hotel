function Food(){
    let foods = ['Beans','Ugali','Ndengu','Chapati','Viazi Tamu','Viazi Chemsha','Chipo'];
    return(
        <>
        <h3>Ordered foods</h3>
        <ul>
            {foods.map((order)=>(<li>{order}</li>))};
        </ul>
        </>
    )
}

export default Food