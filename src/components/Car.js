function Car (props){
    const {carInfo} = props;
    const {brand, color} = carInfo;

    const display = `Hi, I'm a ${brand} ${color} Car`;
    return(
        <h2>{display}</h2>
    );
}
export default Car;