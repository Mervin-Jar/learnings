import Car from './Car';
import Apple from './Apple';


function Garage(props){
    const carInfo =
        { brand: 'Ferrari', color: 'Black'};
    const carList = [
        { brand: 'BMW', color: 'Red'},
        { brand: 'Ford', color: 'Blue'},
        { brand: 'Hyundai', color: 'Green'},
    ];
    const numberList = [1,2,3,4,5,6];
    const appleInfo = { type: 'Fuji', color: 'Red'}
    const isDoorOpened = true;
    return(
        <>
            <h1>Who lives inside the garage </h1>
            <Car carInfo = {carInfo}/>
            <Apple appleInfo = {appleInfo}/>
            {isDoorOpened?<h2>Door is opened</h2>:<h2>Door is closed</h2>}
            <ul>
                { carList.map((carInfo) => <li key ={carInfo.brand}><Car carInfo={carInfo}/></li>)}
                { numberList.map((e,index)=> <p key={index}>{e}</p>)}
            </ul>
        </>
    );
}
export default Garage;