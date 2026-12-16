const Animal = ({animal, onShowDetail}) => {
    return ( 
        <section onClick={() => onShowDetail(animal.id)}>
            <img src={animal.imageUrl} alt="" />
            <h2>{animal.name}</h2>
        </section>
     );
}
 
export default Animal;